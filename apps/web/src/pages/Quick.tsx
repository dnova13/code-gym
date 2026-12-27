import { useState } from "react";
import { get, message, post, type ProblemLink } from "../api.ts";
import { useTitle } from "../hooks.ts";
import { useLangOrder } from "../langOrder.tsx";
import { LANGS, LANG_NAME, load, save } from "../lang.ts";
import { Markdown } from "../Markdown.tsx";
import { Solver } from "../Solver.tsx";
import { LangTabs } from "../ui.tsx";

type Item = ProblemLink & { reason: "weak" | "stale" | "fresh" | "core" };
const REASON: Record<Item["reason"], string> = { weak: "자주 틀리는 주제", stale: "오래 안 본 주제", fresh: "안 풀어본 주제", core: "핵심 주제" };

export function Quick() {
  useTitle("속성");
  const langs = useLangOrder(LANGS);
  const [target, setTarget] = useState("");
  const [lang, setLang] = useState(() => load("lang", "kotlin"));
  const [summary, setSummary] = useState("");
  const [items, setItems] = useState<Item[] | null>(null);
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState<string[]>([]);
  const [error, setError] = useState("");

  const guard = async (job: () => Promise<void>) => {
    setError("");
    try {
      await job();
    } catch (e) {
      setError(message(e));
    }
  };
  const choose = (next: string) =>
    guard(async () => {
      setSummary((await get<{ summary: string }>(`/quick/${next}`)).summary);
      setTarget(next);
      setSeen([]);
    });
  const draw = () =>
    guard(async () => {
      let exclude = seen;
      let picked = await post<Item[]>("/quick", { target, lang, exclude });
      if (picked.length === 0) {
        exclude = []; // 핵심 문제를 한 바퀴 다 돌았으면 처음부터 다시 낸다
        picked = await post<Item[]>("/quick", { target, lang, exclude });
      }
      setItems(picked);
      setSeen([...exclude, ...picked.map((p) => p.problemId)]);
      setAt(0);
    });
  const quit = () => {
    setItems(null);
    setTarget("");
  };

  if (items && at < items.length) {
    const item = items[at];
    return (
      <main className="workspace">
        <div className="quick-bar">
          <span>⚡ {at + 1} / {items.length}</span>
          <span className="muted">{REASON[item.reason]}</span>
          <button className="small" onClick={quit}>그만하기</button>
        </div>
        <Solver
          key={`${item.problemId}:${at}`}
          problemId={item.problemId}
          lang={item.lang}
          mode="blank"
          after={() => <button className="primary" autoFocus onClick={() => { setAt(at + 1); scrollTo(0, 0); }}>{at + 1 < items.length ? "다음" : "마치기"}</button>}
        />
      </main>
    );
  }
  if (items) {
    return (
      <main className="page narrow">
        <h1>{items.length}문제를 끝냈습니다</h1>
        <p>틀리거나 정답을 본 문제는 내일부터 복습에 나옵니다.</p>
        {error && <p className="error">{error}</p>}
        <div className="actions"><button className="primary" onClick={draw}>5개 더</button><button onClick={quit}>끝내기</button></div>
      </main>
    );
  }
  if (target) {
    return (
      <main className="page">
        <h1>{target === "algorithm" ? "알고리즘" : target === "ai-data" ? "AI·데이터" : LANG_NAME[target]} 한 장 요약</h1>
        {target === "algorithm" && <LangTabs langs={LANGS} value={lang} onChange={(l) => { save("lang", l); setLang(l); }} />}
        {error && <p className="error">{error}</p>}
        <div className="actions"><button className="primary" onClick={draw}>문제 풀기</button><button onClick={quit}>다른 것 고르기</button></div>
        <Markdown text={summary} />
      </main>
    );
  }
  return (
    <main className="page narrow">
      <h1>⚡ 속성</h1>
      <p className="muted">한 장 요약을 보고 핵심 문제를 5개씩 풉니다. 언제든 멈출 수 있습니다.</p>
      {error && <p className="error">{error}</p>}
      <h2>언어</h2>
      <div className="picker">{langs.map((l) => <button key={l} onClick={() => choose(l)}>{LANG_NAME[l]}</button>)}</div>
      <h2>그 밖에</h2>
      <div className="picker"><button onClick={() => choose("algorithm")}>알고리즘</button><button onClick={() => choose("ai-data")}>AI·데이터</button></div>
    </main>
  );
}
