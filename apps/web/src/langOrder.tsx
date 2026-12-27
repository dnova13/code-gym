import { createContext, useContext, useRef, useState } from "react";
import { message, put } from "./api.ts";
import { LANGS, LANG_NAME } from "./lang.ts";

/** 사용자가 정한 언어 순서 */
export const LangOrder = createContext<string[]>(LANGS);

/** 정한 순서대로 줄 세운다. 순서에 없는 언어는 뒤에 그대로 둔다 */
export function useLangOrder(langs: string[]): string[] {
  const order = useContext(LangOrder);
  const rank = (lang: string) => (order.includes(lang) ? order.indexOf(lang) : order.length);
  return [...langs].sort((a, b) => rank(a) - rank(b));
}

/** 끌어서 옮기거나 화살표로 순서를 바꾼다. 바꾸면 바로 저장한다 */
export function LangOrderEditor({ onSaved }: { onSaved: (order: string[]) => void }) {
  const saved = useLangOrder(LANGS);
  const [order, setOrder] = useState(saved);
  const list = useRef<HTMLOListElement>(null);
  const [dragged, setDragged] = useState<string | null>(null);
  const [status, setStatus] = useState<{ error?: string; done?: boolean }>({});
  // 빠르게 여러 번 눌러도 누른 차례대로 저장한다
  const last = useRef<Promise<unknown>>(Promise.resolve());

  const moved = (lang: string, to: number) => {
    const next = order.filter((l) => l !== lang);
    next.splice(to, 0, lang);
    return next;
  };
  const store = (next: string[]) => {
    setOrder(next);
    setStatus({});
    last.current = last.current.then(() => put("/settings", { langOrder: next })).then(
      () => {
        onSaved(next);
        setStatus({ done: true });
      },
      (e: unknown) => setStatus({ error: message(e) }),
    );
  };

  return (
    <>
      <ol
        ref={list}
        className="lang-order"
        onPointerMove={(e) => {
          if (!dragged) return;
          const rows = [...list.current!.children].map((row) => row.getBoundingClientRect());
          const over = rows.findIndex((row) => e.clientY < row.bottom);
          const to = over < 0 ? rows.length - 1 : over;
          if (order[to] !== dragged) setOrder(moved(dragged, to));
        }}
        onPointerUp={() => {
          if (!dragged) return;
          setDragged(null);
          if (order.join() !== saved.join()) store(order);
        }}
        onPointerCancel={() => {
          if (!dragged) return;
          setDragged(null);
          setOrder(saved);
        }}
      >
        {order.map((lang, i) => (
          <li
            key={lang}
            className={lang === dragged ? "dragged" : undefined}
            onPointerDown={(e) => {
              if (e.button !== 0 || (e.target as Element).closest("button")) return;
              list.current!.setPointerCapture(e.pointerId); // 줄은 자리가 바뀌므로 목록이 붙잡는다
              setDragged(lang);
            }}
          >
            <span className="grip" aria-hidden="true">⠿</span>
            <span>{LANG_NAME[lang]}</span>
            <button className="small" aria-label={`${LANG_NAME[lang]} 위로`} disabled={i === 0} onClick={() => store(moved(lang, i - 1))}>↑</button>
            <button className="small" aria-label={`${LANG_NAME[lang]} 아래로`} disabled={i === order.length - 1} onClick={() => store(moved(lang, i + 1))}>↓</button>
          </li>
        ))}
      </ol>
      <div className="actions">
        <button className="small" disabled={order.join() === LANGS.join()} onClick={() => store(LANGS)}>기본 순서로</button>
        <span className={status.error ? "error" : "muted"} role="status">{status.error ?? (status.done ? "저장했습니다" : "")}</span>
      </div>
    </>
  );
}
