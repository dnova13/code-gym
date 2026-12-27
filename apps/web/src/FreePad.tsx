import { useCallback, useEffect, useRef, useState } from "react";
import { get, message, post, put, type RunResult } from "./api.ts";
import { Editor, useGuide } from "./Editor.tsx";
import { GuidePicker } from "./guideLevel.tsx";
import { RunOutput } from "./Output.tsx";
import { Loading } from "./ui.tsx";

interface Props {
  problemId: string;
  lang: string;
  /** 문제 화면에 지금 있는 코드 */
  problemCode: string;
  sampleInput: string;
  /** 추천할 답이 있는 문제인지 */
  guided: boolean;
  /** 다른 탭을 보는 동안에는 코드와 결과를 간직한 채 숨는다 */
  active: boolean;
}

// 앞의 저장이 끝난 뒤에 저장하고 읽어야 옛 코드가 새 코드를 덮지 않는다
let saving: Promise<unknown> = Promise.resolve();

/** 문제 옆에서 처음부터 끝까지 직접 써 보는 곳. 채점하지 않고 문제와 언어마다 하나씩 저장한다 */
export function FreePad({ problemId, lang, problemCode, sampleInput, guided, active }: Props) {
  const url = `/free?${new URLSearchParams({ problem: problemId, lang })}`;
  const [code, setCode] = useState<string | null>(null);
  const [input, setInput] = useState(sampleInput);
  const [run, setRun] = useState<RunResult | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saveState, setSaveState] = useState<"saved" | "saving" | "failed">("saved");
  const [round, setRound] = useState(0);
  const { guide, setLevel } = useGuide(problemId, lang, guided && active);
  const pending = useRef<string | null>(null);
  const results = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    setError("");
    saving.then(() => get<{ code: string | null }>(url)).then(
      (data) => live && setCode(data.code ?? ""),
      (e: unknown) => live && setError(message(e)),
    );
    return () => {
      live = false;
    };
  }, [url, round]);

  const flush = useCallback(() => {
    saving = saving.then(async () => {
      const next = pending.current;
      if (next === null) return;
      pending.current = null;
      setSaveState("saving");
      try {
        await put(url, { code: next });
        setSaveState("saved");
      } catch {
        pending.current ??= next;
        setSaveState("failed");
      }
    });
  }, [url]);
  useEffect(() => {
    const timer = setTimeout(flush, 500);
    return () => clearTimeout(timer);
  }, [code, flush]);
  useEffect(() => {
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [flush]);

  if (!active) return null;
  if (code === null) return <Loading error={error} retry={() => setRound((r) => r + 1)} />;

  const edit = (next: string) => {
    if (next === code) return;
    pending.current = next;
    setCode(next);
  };
  const start = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      setRun(await post<RunResult>("/run", { lang, code, input }));
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
      requestAnimationFrame(() => results.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    }
  };

  return (
    <>
      <Editor lang={lang} value={code} onChange={edit} onRun={start} guide={guide} />
      <div className="toolbar">
        <button className="primary" onClick={start} disabled={busy} title="Ctrl 또는 ⌘ + Enter">{busy ? "실행 중…" : "▶ 실행"}</button>
        <button onClick={() => edit(problemCode)} title="지금 코드를 문제 코드로 바꿉니다. Ctrl 또는 ⌘ + Z로 되돌릴 수 있습니다">문제 코드 가져오기</button>
        <button onClick={() => edit("")} title="Ctrl 또는 ⌘ + Z로 되돌릴 수 있습니다">초기화</button>
        <span className={saveState === "failed" ? "error" : "muted"} role="status">
          {saveState === "failed" ? "저장하지 못했습니다" : saveState === "saving" ? "저장 중…" : "자동 저장"}
        </span>
        {guided && <GuidePicker value={guide.level} onChange={setLevel} title="치는 동안 이어질 답을 흐리게 보여줍니다. Tab을 누르면 한 줄씩 들어갑니다" />}
      </div>
      <details open={!!sampleInput}>
        <summary>실행할 때 넣을 입력값</summary>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={5} spellCheck={false} aria-label="입력값" />
      </details>
      <div ref={results} aria-live="polite">
        {error && <p className="error">{error}</p>}
        {run && <RunOutput result={run} />}
      </div>
    </>
  );
}
