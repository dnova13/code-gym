import { Link, useParams, useSearchParams } from "react-router";
import { solveUrl, type TopicDetail } from "../api.ts";
import { Compare } from "../Compare.tsx";
import { useData, useTitle } from "../hooks.ts";
import { LANG_NAME, LEVEL_NAME, MENU_NAME, TYPE_NAME, load, save } from "../lang.ts";
import { Markdown } from "../Markdown.tsx";
import { LangTabs, Loading } from "../ui.tsx";

const TABS = { guide: "설명", compare: "언어 비교", problems: "문제" } as const;

export function TopicPage() {
  const { id = "" } = useParams();
  const [params, setParams] = useSearchParams();
  const { data: topic, error, reload } = useData<TopicDetail>(`/topics/${id}`);
  useTitle(topic?.title ?? "");
  if (!topic) return <Loading error={error} retry={reload} />;
  if (!topic.ready) return <main className="page"><h1>{topic.title}</h1><p>아직 준비 중인 주제입니다.</p><Link to={`/${topic.menu}`}>{MENU_NAME[topic.menu]} 목록으로</Link></main>;

  const tab = (params.get("tab") ?? "guide") as keyof typeof TABS;
  const wanted = params.get("lang") ?? load("lang", "kotlin");
  const lang = topic.langs.includes(wanted) ? wanted : topic.langs[0];
  const set = (next: Record<string, string>) => setParams({ tab, lang, ...next }, { replace: true });
  const pick = (next: string) => {
    save("lang", next);
    set({ lang: next });
  };
  const algorithm = topic.menu === "algorithm";
  const problems = topic.problems.filter((p) => p.langs.includes(lang));

  return (
    <main className="page wide">
      <p className="crumbs"><Link to={`/${topic.menu}`}>{MENU_NAME[topic.menu]}</Link> · {LEVEL_NAME[topic.level]}{topic.core && " · 핵심"}</p>
      <h1>{topic.title}</h1>
      <nav className="tabs">
        {(Object.keys(TABS) as (keyof typeof TABS)[]).map((key) => (
          <button key={key} aria-current={tab === key} onClick={() => set({ tab: key })}>
            {key === "compare" && topic.compare.length === 1 ? "예시 코드" : TABS[key]}
          </button>
        ))}
      </nav>
      {tab === "guide" && (
        <article className="reading">
          <Markdown text={topic.guide} />
          <button className="primary" onClick={() => { set({ tab: "problems" }); scrollTo(0, 0); }}>문제 풀기</button>
        </article>
      )}
      {tab === "compare" && <Compare items={topic.compare} first={params.has("lang") ? lang : undefined} />}
      {tab === "problems" && (
        <>
          {topic.langs.length > 1 && (
            <LangTabs
              langs={topic.langs}
              value={lang}
              onChange={pick}
              badge={(l) => {
                const mine = topic.problems.filter((p) => p.langs.includes(l));
                const done = mine.filter((p) => p.solvedLangs.includes(l)).length;
                return <span className="muted"> {done}/{mine.length}</span>;
              }}
            />
          )}
          <ul className="topics">
            {problems.map((p) => (
              <li key={p.id}>
                <Link className="topic" to={solveUrl(p.id, lang)}>
                  <span>{p.solvedLangs.includes(lang) && <span className="tick" title="푼 문제">✓ </span>}{p.title}</span>
                  <span className="muted">{algorithm ? "빈칸 / 직접 쓰기" : TYPE_NAME[p.type]}</span>
                </Link>
              </li>
            ))}
          </ul>
          {algorithm && <p className="muted">지금 고른 언어: {LANG_NAME[lang]}. 문제 화면에서도 바꿀 수 있습니다.</p>}
        </>
      )}
    </main>
  );
}
