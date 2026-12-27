import { classHighlighter, highlightCode } from "@lezer/highlight";
import { Fragment, useMemo, type ReactNode } from "react";
import { languageOf } from "./lang.ts";

type Token = { text: string; className: string };

function tokenize(code: string, lang: string): Token[] {
  const language = languageOf(lang);
  if (!language) return [{ text: code, className: "" }];
  const tokens: Token[] = [];
  highlightCode(
    code,
    language.parser.parse(code),
    classHighlighter,
    (text, className) => tokens.push({ text, className }),
    () => tokens.push({ text: "\n", className: "" }),
  );
  return tokens;
}

/** 색을 입힌 읽기 전용 코드 */
export function CodeView({ code, lang }: { code: string; lang: string }) {
  const tokens = useMemo(() => tokenize(code.trimEnd(), lang), [code, lang]);
  return (
    <pre className="code">
      <code>
        {tokens.map((t, i) => (t.className ? <span key={i} className={t.className}>{t.text}</span> : t.text))}
      </code>
    </pre>
  );
}

interface BlankProps {
  code: string;
  lang: string;
  values: string[];
  onChange: (values: string[]) => void;
  onSubmit: () => void;
  disabled: boolean;
}

/** ⟦1⟧ 자리에 입력칸이 들어간 코드 */
export function BlankCode({ code, lang, values, onChange, onSubmit, disabled }: BlankProps) {
  // 구문 분석이 깨지지 않도록 빈칸을 평범한 이름으로 바꿔서 색을 입힌 뒤 입력칸으로 되돌린다
  const tokens = useMemo(() => tokenize(code.trimEnd().replace(/⟦(\d+)⟧/g, "_B$1_"), lang), [code, lang]);

  const field = (n: number): ReactNode => (
    <input
      className="blank"
      value={values[n - 1] ?? ""}
      disabled={disabled}
      aria-label={`빈칸 ${n}`}
      placeholder={String(n)}
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      style={{ width: `calc(${Math.max(6, [...(values[n - 1] ?? "")].length + 1)}ch + 14px)` }}
      onChange={(e) => onChange(values.map((v, i) => (i === n - 1 ? e.target.value : v)))}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) onSubmit();
      }}
    />
  );

  return (
    <pre className="code blank-code">
      <code>
        {tokens.map((t, i) => (
          <Fragment key={i}>
            {t.text.split(/_B(\d+)_/).map((part, j) =>
              j % 2 === 1 ? <Fragment key={j}>{field(Number(part))}</Fragment> : part && <span key={j} className={t.className}>{part}</span>,
            )}
          </Fragment>
        ))}
      </code>
    </pre>
  );
}

export const fillBlanks = (code: string, blanks: string[]) => code.replace(/⟦(\d+)⟧/g, (_, n: string) => blanks[Number(n) - 1] ?? "");
