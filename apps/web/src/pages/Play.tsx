import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError, del, get, message, post, put, type RunResult, type Script, type ScriptInfo } from "../api.ts";
import { AssistPicker, Editor, useAssist } from "../Editor.tsx";
import { useData, useTitle } from "../hooks.ts";
import { LANGS, LANG_NAME, TEMPLATE, load, save } from "../lang.ts";
import { RunOutput } from "../Output.tsx";

const ALL = [...LANGS, "python-ai"];

/** id가 없으면 저장하지 않은 연습장이다. 연습장은 언어마다 하나씩 브라우저에만 남는다 */
interface Sheet {
  id: number | null;
  name: string;
  lang: string;
  code: string;
}
const scratch = (lang: string): Sheet => ({ id: null, name: "연습장", lang, code: load(`play:${lang}`, TEMPLATE[lang]!) });

export function Play() {
  useTitle("스크립트");
  const { data: scripts, error: listError, reload } = useData<ScriptInfo[]>("/scripts");
  const [sheet, setSheet] = useState<Sheet>(() => scratch(load("play:lang", "kotlin")));
  const [input, setInput] = useState("");
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState("");
  const [saveState, setSaveState] = useState<"saved" | "saving" | "failed">("saved");
  const [busy, setBusy] = useState(false);
  const [assist, setAssist] = useAssist(sheet.lang);
  const { id, lang, code } = sheet;

  // 아직 저장하지 않은 코드. 다른 스크립트를 열거나 화면을 떠나기 전에 먼저 저장한다
  const pending = useRef<{ id: number | null; lang: string; code: string } | null>(null);
  const last = useRef<Promise<void>>(Promise.resolve());
  const flush = useCallback(() => {
    const job = async () => {
      const next = pending.current;
      if (!next) return;
      pending.current = null;
      if (next.id === null) return save(`play:${next.lang}`, next.code);
      setSaveState("saving");
      try {
        await put(`/scripts/${next.id}`, { code: next.code });
        setSaveState("saved");
      } catch (e) {
        pending.current ??= next;
        setSaveState("failed");
        throw e;
      }
    };
    // 앞의 저장이 끝난 뒤에 저장해야 옛 코드가 새 코드를 덮지 않는다
    return (last.current = last.current.catch(() => {}).then(job));
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => void flush().catch(() => {}), 500);
    return () => clearTimeout(timer);
  }, [code, flush]);
  useEffect(() => {
    const leave = () => void flush().catch(() => {});
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [flush]);

  const edit = (next: string) => {
    if (next === code) return;
    pending.current = { id, lang, code: next };
    setSheet({ ...sheet, code: next });
  };

  const [moving, setMoving] = useState(false);
  /** 지금 코드를 저장한 뒤에 다른 스크립트로 옮긴다 */
  const move = async (next: () => Promise<Sheet> | Sheet) => {
    if (moving) return;
    setMoving(true);
    setError("");
    try {
      await flush();
      setSheet(await next());
      setSaveState("saved");
      setResult(null);
    } catch (e) {
      setError(message(e));
    } finally {
      setMoving(false);
    }
  };
  const openScratch = (next: string) =>
    move(() => {
      save("play:lang", next);
      return scratch(next);
    });
  const create = (newLang: string, from: string) =>
    move(async () => {
      const made = await post<Script>("/scripts", { name: nextName(), lang: newLang, code: from });
      reload();
      return made;
    });
  const nextName = () => {
    const names = new Set(scripts?.map((s) => s.name));
    let n = 1;
    while (names.has(`스크립트 ${n}`)) n++;
    return `스크립트 ${n}`;
  };
  const rename = async (name: string) => {
    if (id === null || !name.trim() || name.trim() === sheet.name) return;
    try {
      await put(`/scripts/${id}`, { name });
      setSheet((now) => (now.id === id ? { ...now, name: name.trim() } : now));
      reload();
    } catch (e) {
      setError(message(e));
    }
  };
  const remove = () => {
    if (id === null || !confirm(`'${sheet.name}' 스크립트를 삭제할까요? 되돌릴 수 없습니다.`)) return;
    pending.current = null;
    void move(async () => {
      await del(`/scripts/${id}`).catch((e: unknown) => {
        if (!(e instanceof ApiError && e.status === 404)) throw e; // 다른 창에서 이미 지웠다
      });
      reload();
      return scratch(lang);
    });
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
      <aside className="script-list">
        <select
          aria-label="새 스크립트 만들기"
          value=""
          onChange={(e) => create(e.target.value, TEMPLATE[e.target.value]!)}
          disabled={moving || !scripts}
        >
          <option value="" disabled>+ 새 스크립트</option>
          {ALL.map((l) => <option key={l} value={l}>{LANG_NAME[l]}</option>)}
        </select>
        <ul>
          <li><button aria-current={id === null} onClick={() => id !== null && openScratch(lang)}><span>연습장</span></button></li>
          {scripts?.map((s) => (
            <li key={s.id}>
              <button aria-current={s.id === id} onClick={() => s.id !== id && move(() => get<Script>(`/scripts/${s.id}`))}>
                <span>{s.name}</span>
                <small>{LANG_NAME[s.lang]}</small>
              </button>
            </li>
          ))}
        </ul>
        {listError && <p className="error">{listError}</p>}
      </aside>
      <section className="solver-main">
        <div className="toolbar top">
          {id === null ? (
            <label className="inline-field">
              언어
              <select value={lang} onChange={(e) => openScratch(e.target.value)} disabled={moving}>
                {ALL.map((l) => <option key={l} value={l}>{LANG_NAME[l]}</option>)}
              </select>
            </label>
          ) : (
            <>
              <input
                key={`${id}:${sheet.name}`}
                className="script-name"
                aria-label="스크립트 이름"
                defaultValue={sheet.name}
                maxLength={60}
                onBlur={(e) => {
                  if (!e.target.value.trim()) e.target.value = sheet.name;
                  void rename(e.target.value);
                }}
                onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && e.currentTarget.blur()}
              />
              <span className="muted">{LANG_NAME[lang]}</span>
            </>
          )}
          <button className="primary" onClick={run} disabled={busy} title="Ctrl 또는 ⌘ + Enter">{busy ? "실행 중…" : "▶ 실행"}</button>
          {id === null ? (
            <>
              <button onClick={() => create(lang, code)} disabled={moving || !scripts}>스크립트로 저장</button>
              <button onClick={() => edit(TEMPLATE[lang]!)} disabled={busy}>초기화</button>
            </>
          ) : (
            <button className="danger" onClick={remove} disabled={moving}>삭제</button>
          )}
          {id !== null && (
            <span className={saveState === "failed" ? "error" : "muted"} role="status">
              {saveState === "failed" ? "저장하지 못했습니다" : saveState === "saving" ? "저장 중…" : "자동 저장"}
            </span>
          )}
          <AssistPicker value={assist} onChange={setAssist} />
        </div>
        <Editor key={id ?? "scratch"} lang={lang} value={code} onChange={edit} onRun={run} assist={assist} />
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
