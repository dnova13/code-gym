import { useState } from "react";
import { Link } from "react-router";
import type { Level, Menu, TopicSummary } from "../api.ts";
import { useData, useTitle } from "../hooks.ts";
import { LANGS, LANG_NAME, LEVEL_NAME, MENU_NAME } from "../lang.ts";
import { Loading } from "../ui.tsx";

const LEVELS: Level[] = ["basic", "intermediate", "advanced"];
const LEAD: Record<Menu, string> = {
  syntax: "언어끼리 비교하면서 문법을 다시 익힙니다. 고급은 언어마다 주제가 다릅니다.",
  algorithm: "같은 문제를 원하는 언어로 풉니다.",
  "ai-data": "pandas와 PyTorch를 Python으로 연습합니다.",
};

function TopicItem({ topic, showLang }: { topic: TopicSummary; showLang: boolean }) {
  const only = showLang && topic.langs.length < LANGS.length ? topic.langs.map((l) => LANG_NAME[l]).join(", ") : "";
  if (!topic.ready) return <li className="topic pending"><span>{topic.title}</span><span className="muted">{only && `${only} · `}준비 중</span></li>;
  return (
    <li>
      <Link className="topic" to={`/topic/${topic.id}`}>
        <span>{topic.title}</span>
        <span className="muted">{only && `${only} · `}{topic.solved}/{topic.total}</span>
      </Link>
    </li>
  );
}

export function Topics({ menu }: { menu: Menu }) {
  useTitle(MENU_NAME[menu]);
  const { data, error, reload } = useData<TopicSummary[]>("/catalog");
  const [readyOnly, setReadyOnly] = useState(false);
  if (!data) return <Loading error={error} retry={reload} />;
  const topics = data.filter((t) => t.menu === menu && (!readyOnly || t.ready));
  return (
    <main className="page">
      <h1>{MENU_NAME[menu]}</h1>
      <p className="muted">{LEAD[menu]}</p>
      <label className="inline-field"><input type="checkbox" checked={readyOnly} onChange={(e) => setReadyOnly(e.target.checked)} />준비된 주제만 보기</label>
      {LEVELS.map((level) => {
        const list = topics.filter((t) => t.level === level);
        return list.length > 0 && (
          <section key={level}>
            <h2>{LEVEL_NAME[level]}</h2>
            <ul className="topics">{list.map((t) => <TopicItem key={t.id} topic={t} showLang={menu === "syntax"} />)}</ul>
          </section>
        );
      })}
    </main>
  );
}
