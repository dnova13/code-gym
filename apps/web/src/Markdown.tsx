import { useState, type ReactElement } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { message, post, type RunResult } from "./api.ts";
import { CodeView } from "./CodeView.tsx";
import { RunOutput } from "./Output.tsx";
import { StepViewer } from "./StepViewer.tsx";

/** 실행 버튼이 달린 코드 */
export function RunnableCode({ code, lang }: { code: string; lang: string }) {
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    setError("");
    try {
      setResult(await post<RunResult>("/run", { lang, code }));
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="runnable">
      <CodeView code={code} lang={lang} />
      <button className="small" onClick={run} disabled={busy}>{busy ? "실행 중…" : "▶ 실행"}</button>
      {error && <p className="error">{error}</p>}
      {result && <RunOutput result={result} />}
    </div>
  );
}

export function Markdown({ text }: { text: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          table: ({ children }) => <div className="table-scroll"><table>{children}</table></div>,
          pre: ({ children, node }) => {
            const props = (children as ReactElement<{ className?: string; children?: string }>).props;
            const lang = /language-([\w-]+)/.exec(props.className ?? "")?.[1] ?? "text";
            const code = String(props.children ?? "");
            const child = node?.children[0];
            const meta = child?.type === "element" ? ((child.data as { meta?: string } | undefined)?.meta ?? "") : "";
            if (lang === "steps") return <StepViewer source={code} />;
            if (meta === "run") return <RunnableCode code={code} lang={lang} />;
            return <CodeView code={code} lang={lang} />;
          },
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

/** 문단 하나짜리 짧은 글 */
export const Inline = ({ text }: { text: string }) => (
  <ReactMarkdown components={{ p: ({ children }) => <>{children}</> }}>{text}</ReactMarkdown>
);
