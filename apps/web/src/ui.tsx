import type { ReactNode } from "react";
import { LANG_NAME } from "./lang.ts";
import { useLangOrder } from "./langOrder.tsx";

export function Loading({ error, retry }: { error?: string; retry?: () => void }) {
  if (!error) return <p className="muted page-state">불러오는 중…</p>;
  return (
    <div className="page-state">
      <p className="error">{error}</p>
      {retry && <button onClick={retry}>다시 시도</button>}
    </div>
  );
}

export function LangTabs({ langs, value, onChange, badge }: { langs: string[]; value: string; onChange: (lang: string) => void; badge?: (lang: string) => ReactNode }) {
  const ordered = useLangOrder(langs);
  return (
    <div className="chips" role="group" aria-label="언어">
      {ordered.map((lang) => (
        <button key={lang} className="chip" aria-pressed={lang === value} onClick={() => onChange(lang)}>
          {LANG_NAME[lang]}
          {badge?.(lang)}
        </button>
      ))}
    </div>
  );
}
