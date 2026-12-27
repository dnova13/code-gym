import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { solveUrl, type TopicDetail, type TopicSummary } from "../api.ts";
import { Compare } from "../Compare.tsx";
import { focusGuide } from "../focus.ts";
import { useData, useTitle } from "../hooks.ts";
import { LANG_NAME, LEVEL_NAME, MENU_NAME, TYPE_NAME, load, save } from "../lang.ts";
import { Markdown, RunnableCode } from "../Markdown.tsx";
import { StepNav } from "../StepNav.tsx";
import { LangTabs, Loading } from "../ui.tsx";

const TABS = { guide: "설명", compare: "언어 비교", problems: "문제" } as const;

export function TopicPage() {
  const { id = "" } = useParams();
  const [params, setParams] = useSearchParams();
  const [everyLang, setEveryLang] = useState(false);
  const { data: topic, error, reload } = useData<TopicDetail>(`/topics/${id}`);
  const { data: catalog } = useData<TopicSummary[]>("/catalog");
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
  const example = topic.compare.find((c) => c.lang === lang);
  /** 문법은 고른 언어만 먼저 보여주고, 원하면 다른 언어도 펼친다 */
  const focused = topic.menu === "syntax" && topic.langs.length > 1;
  const openProblems = () => {
    set({ tab: "problems" });
    scrollTo(0, 0);
  };
  const langTabs = topic.langs.length > 1 && (
    <LangTabs
      langs={topic.langs}
      value={lang}
      onChange={pick}
      badge={(l) => <span className="muted"> {topic.byLang[l]!.solved}/{topic.byLang[l]!.total}</span>}
    />
  );

  // 고급 문법은 언어마다 주제가 다르므로 고른 언어의 주제만 잇는다
  const course = catalog?.filter((t) => t.ready && t.menu === topic.menu && (topic.menu !== "syntax" || t.langs.includes(lang))) ?? [];
  const steps = course.map((t) => ({ id: t.id, title: t.title, group: LEVEL_NAME[t.level], url: `/topic/${t.id}?${new URLSearchParams({ tab, lang })}` }));
  const topicNav = <StepNav steps={steps} id={topic.id} name="주제" />;

  return (
    <main className="page wide">
      <div className="topic-head">
        <p className="crumbs"><Link to={`/${topic.menu}`}>{MENU_NAME[topic.menu]}</Link> · {LEVEL_NAME[topic.level]}{topic.core && " · 핵심"}</p>
        {topicNav}
      </div>
      <h1>{topic.title}</h1>
      {tab !== "problems" && <p><button className="primary small solve-link" onClick={openProblems}>문제 풀기</button></p>}
      {focused && langTabs}
      <nav className="tabs">
        {(Object.keys(TABS) as (keyof typeof TABS)[]).map((key) => (
          <button key={key} aria-current={tab === key} onClick={() => set({ tab: key })}>
            {key === "compare" && topic.compare.length === 1 ? "예시 코드" : TABS[key]}
          </button>
        ))}
      </nav>
      {tab === "guide" && (
        <article className="reading">
          {focused && (
            <label className="inline-field"><input type="checkbox" checked={everyLang} onChange={(e) => setEveryLang(e.target.checked)} />다른 언어 설명도 보기</label>
          )}
          <Markdown text={focused && !everyLang ? focusGuide(topic.guide, lang) : topic.guide} />
          {focused && example && (
            <>
              <h2>{LANG_NAME[lang]} 예시 코드</h2>
              <RunnableCode key={lang} code={example.code} lang={lang} />
            </>
          )}
          <button className="primary" onClick={openProblems}>문제 풀기</button>
        </article>
      )}
      {tab === "compare" && <Compare items={topic.compare} first={params.has("lang") ? lang : undefined} key={lang} />}
      {tab === "problems" && (
        <>
          {!focused && langTabs}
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
      {topicNav}
    </main>
  );
}
