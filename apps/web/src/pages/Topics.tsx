import { useState } from "react";
import { Link } from "react-router";
import type { Level, Menu, TopicSummary } from "../api.ts";
import { useData, useTitle } from "../hooks.ts";
import { LANGS, LANG_NAME, LEVEL_NAME, MENU_NAME, load, save } from "../lang.ts";
import { LangTabs, Loading } from "../ui.tsx";

const LEVELS: Level[] = ["basic", "intermediate", "advanced"];
const LEAD: Record<Menu, string> = {
  syntax: "공부할 언어를 고르세요. 설명, 예시 코드, 문제가 고른 언어로 나옵니다.",
  algorithm: "같은 문제를 원하는 언어로 풉니다.",
  "ai-data": "pandas와 PyTorch를 Python으로 연습합니다.",
};

function TopicItem({ topic, lang }: { topic: TopicSummary; lang?: string }) {
  if (!topic.ready) return <li className="topic pending"><span>{topic.title}</span><span className="muted">준비 중</span></li>;
  const { solved, total } = lang ? topic.byLang[lang]! : topic;
  return (
    <li>
      <Link className="topic" to={`/topic/${topic.id}${lang ? `?lang=${lang}` : ""}`}>
        <span>{topic.title}</span>
        <span className="muted">{solved > 0 && solved === total && <span className="tick" title="모두 풀었습니다">✓ </span>}{solved}/{total}</span>
      </Link>
    </li>
  );
}

export function Topics({ menu }: { menu: Menu }) {
  useTitle(MENU_NAME[menu]);
  const { data, error, reload } = useData<TopicSummary[]>("/catalog");
  const [readyOnly, setReadyOnly] = useState(false);
  const [chosen, setChosen] = useState(() => load("lang", "kotlin"));
  if (!data) return <Loading error={error} retry={reload} />;
  const lang = menu === "syntax" ? (LANGS.includes(chosen) ? chosen : LANGS[0]!) : undefined;
  const all = data.filter((t) => t.menu === menu && (!lang || t.langs.includes(lang)));
  const topics = all.filter((t) => !readyOnly || t.ready);
  return (
    <main className="page">
      <h1>{MENU_NAME[menu]}</h1>
      <p className="muted">{LEAD[menu]}</p>
      {lang && <LangTabs langs={LANGS} value={lang} onChange={(next) => { save("lang", next); setChosen(next); }} />}
      {lang && <Link className="muted" to="/profile">언어 순서 바꾸기</Link>}
      {all.some((t) => !t.ready) && (
        <label className="inline-field"><input type="checkbox" checked={readyOnly} onChange={(e) => setReadyOnly(e.target.checked)} />준비된 주제만 보기</label>
      )}
      {LEVELS.map((level) => {
        const list = topics.filter((t) => t.level === level);
        return list.length > 0 && (
          <section key={level}>
            <h2>{LEVEL_NAME[level]}{lang && level === "advanced" && ` · ${LANG_NAME[lang]}`}</h2>
            <ul className="topics">{list.map((t) => <TopicItem key={t.id} topic={t} lang={lang} />)}</ul>
          </section>
        );
      })}
    </main>
  );
}
