import { useEffect, useState } from "react";
import { message, post, type RunResult } from "../api.ts";
import { AssistPicker, Editor, useAssist } from "../Editor.tsx";
import { useTitle } from "../hooks.ts";
import { LANGS, LANG_NAME, TEMPLATE, load, save } from "../lang.ts";
import { RunOutput } from "../Output.tsx";

const ALL = [...LANGS, "python-ai"];

export function Play() {
  useTitle("실행창");
  const [lang, setLang] = useState(() => load("play:lang", "kotlin"));
  const [code, setCode] = useState(() => load(`play:${lang}`, TEMPLATE[lang]));
  const [input, setInput] = useState("");
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [assist, setAssist] = useAssist(lang);

  useEffect(() => {
    const timer = setTimeout(() => save(`play:${lang}`, code), 300);
    return () => clearTimeout(timer);
  }, [lang, code]);

  const change = (next: string) => {
    save(`play:${lang}`, code);
    save("play:lang", next);
    setLang(next);
    setCode(load(`play:${next}`, TEMPLATE[next]));
    setResult(null);
    setError("");
  };
  const run = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      setResult(await post<RunResult>("/run", { lang, code, input }));
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="workspace play">
      <section className="solver-main">
        <div className="toolbar top">
          <label className="inline-field">
            언어
            <select value={lang} onChange={(e) => change(e.target.value)}>
              {ALL.map((l) => <option key={l} value={l}>{LANG_NAME[l]}</option>)}
            </select>
          </label>
          <button className="primary" onClick={run} disabled={busy} title="Ctrl 또는 ⌘ + Enter">{busy ? "실행 중…" : "▶ 실행"}</button>
          <button onClick={() => setCode(TEMPLATE[lang])} disabled={busy}>초기화</button>
          <AssistPicker value={assist} onChange={setAssist} />
        </div>
        <Editor lang={lang} value={code} onChange={setCode} onRun={run} assist={assist} />
      </section>
      <section className="play-side">
        <label className="stack">입력값<textarea value={input} onChange={(e) => setInput(e.target.value)} rows={4} spellCheck={false} placeholder="프로그램이 읽을 값이 있으면 실행하기 전에 적어 두세요" /></label>
        <h3>결과</h3>
        <div aria-live="polite">
          {error && <p className="error">{error}</p>}
          {result ? <RunOutput result={result} /> : !error && <p className="muted">실행하면 여기에 나옵니다.</p>}
        </div>
      </section>
    </main>
  );
}
