import { useState } from "react";
import { RunnableCode } from "./Markdown.tsx";
import { useLangOrder } from "./langOrder.tsx";
import { LANG_NAME, load, save } from "./lang.ts";

const MAX = 4;

/** 고른 언어 2~4개의 코드를 나란히 보여준다. 고른 언어는 기억해 둔다 */
export function Compare({ items, first }: { items: { lang: string; code: string }[]; first?: string }) {
  const [chosen, setChosen] = useState<string[]>(() => {
    const saved = load<string[]>("compare", ["kotlin", "java", "python"]);
    return first && !saved.includes(first) ? [first, ...saved].slice(0, MAX) : saved;
  });
  const langs = useLangOrder(items.map((i) => i.lang));
  if (items.length === 1) return <RunnableCode code={items[0].code} lang={items[0].lang} />;

  const toggle = (lang: string) => {
    const next = chosen.includes(lang) ? chosen.filter((l) => l !== lang) : [...chosen, lang];
    if (next.length < 2 || next.length > MAX) return;
    setChosen(next);
    save("compare", next);
  };
  const shown = chosen.flatMap((lang) => items.filter((i) => i.lang === lang));
  return (
    <>
      <div className="chips" role="group" aria-label="비교할 언어">
        {langs.map((lang) => (
          <button
            key={lang}
            className="chip"
            aria-pressed={chosen.includes(lang)}
            disabled={chosen.includes(lang) ? chosen.length <= 2 : chosen.length >= MAX}
            onClick={() => toggle(lang)}
          >
            {LANG_NAME[lang]}
          </button>
        ))}
        <span className="muted">2~4개</span>
      </div>
      <div className="compare">
        {shown.map(({ lang, code }) => (
          <section key={lang}>
            <h3>{LANG_NAME[lang]}</h3>
            <RunnableCode code={code} lang={lang} />
          </section>
        ))}
      </div>
    </>
  );
}
