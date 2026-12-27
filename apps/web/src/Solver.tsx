import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  message, post, put,
  type Attempt, type Draft, type GradeResult, type Mode, type Problem, type RunResult, type Solution, type TopicDetail,
} from "./api.ts";
import { BlankCode, CodeView, fillBlanks } from "./CodeView.tsx";
import { Compare } from "./Compare.tsx";
import { Editor, useGuide } from "./Editor.tsx";
import { GuidePicker } from "./guideLevel.tsx";
import { useData } from "./hooks.ts";
import { LANG_NAME, TYPE_NAME } from "./lang.ts";
import { focusGuide } from "./focus.ts";
import { FreePad } from "./FreePad.tsx";
import { Inline, Markdown } from "./Markdown.tsx";
import { GradeOutput, RunOutput } from "./Output.tsx";
import { Loading } from "./ui.tsx";

interface Props {
  problemId: string;
  lang: string;
  mode?: Mode | null;
  /** 문제를 끝낸 뒤 보여줄 버튼 */
  after?: (retry: () => void) => ReactNode;
  /** 문제 위에 놓을 것 (언어, 형식 고르기). 자유 입력 탭이면 free가 참이다 */
  controls?: (free: boolean) => ReactNode;
}

export function Solver({ problemId, lang, mode, after, controls }: Props) {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [draft, setDraft] = useState<Draft>({});
  const [hints, setHints] = useState<string[]>([]);
  const [solution, setSolution] = useState<Solution | null>(null);
  const [solved, setSolved] = useState(false);
  const [grade, setGrade] = useState<GradeResult | null>(null);
  const [run, setRun] = useState<RunResult | null>(null);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<"" | "run" | "grade">("");
  const [side, setSide] = useState<"problem" | "guide" | "compare">("problem");
  const [round, setRound] = useState(0);
  /** 자유 입력 탭. 다른 문제로 넘어가면 문제 탭부터 보여준다 */
  const [pad, setPad] = useState({ problemId: "", open: false });
  const dirty = useRef(false);
  const latest = useRef({ attempt, draft });
  latest.current = { attempt, draft };
  const results = useRef<HTMLDivElement>(null);

  const emptyDraft = (p: Problem): Draft =>
    p.type === "quiz" ? {} : p.type === "blank" ? { blanks: Array<string>(p.blankCount).fill("") } : { code: p.code };

  useEffect(() => {
    let active = true;
    setProblem(null);
    setSolution(null);
    setSolved(false);
    setGrade(null);
    setRun(null);
    setError("");
    setSide("problem");
    dirty.current = false;
    post<{ attempt: Attempt; problem: Problem }>("/attempts", { problemId, lang, mode }).then(
      (data) => {
        if (!active) return;
        setProblem(data.problem);
        setAttempt(data.attempt);
        setHints(data.attempt.hints);
        setDraft(data.attempt.draft ?? emptyDraft(data.problem));
        setInput(data.problem.sampleInput);
      },
      (e: unknown) => active && setError(message(e)),
    );
    return () => {
      active = false;
      // 자동 저장을 기다리던 중에 다른 문제로 넘어가면 바로 저장한다
      const { attempt: left, draft: unsaved } = latest.current;
      if (dirty.current && left) put(`/attempts/${left.id}/draft`, unsaved).catch(() => {});
      dirty.current = false;
    };
  }, [problemId, lang, mode, round]);

  const finished = solution !== null;
  const writing = problem?.id === problemId && problem.type !== "quiz" && problem.type !== "blank" && !finished;
  const { guide, setLevel } = useGuide(problemId, lang, writing);
  const tellAssisted = () => {
    if (attempt) post(`/attempts/${attempt.id}/assist`).catch(() => {}); // 기록하지 못해도 푸는 데는 지장이 없다
  };
  const change = (next: Draft) => {
    dirty.current = true;
    setDraft(next);
  };

  // 쓰던 코드를 자동으로 저장해서 나중에 이어서 풀 수 있게 한다
  useEffect(() => {
    if (!attempt || finished || !dirty.current || busy) return;
    const timer = setTimeout(() => {
      dirty.current = false;
      put(`/attempts/${attempt.id}/draft`, draft).catch(() => {
        dirty.current = true;
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [draft, attempt, finished, busy]);

  const code = !problem ? "" : problem.type === "blank" ? fillBlanks(problem.code, draft.blanks ?? []) : (draft.code ?? "");

  const act = useCallback(async (kind: "run" | "grade", job: () => Promise<void>) => {
    setBusy(kind);
    setError("");
    try {
      await job();
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy("");
      requestAnimationFrame(() => results.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    }
  }, []);

  if (!problem || !attempt) return <Loading error={error} retry={() => setRound((r) => r + 1)} />;

  const runCode = () => {
    if (busy) return;
    void act("run", async () => {
      setGrade(null);
      setRun(await post<RunResult>("/run", { lang, code, input }));
    });
  };
  const submit = () => {
    if (busy || finished) return;
    void act("grade", async () => {
      const data = await post<{ result: GradeResult; solution: Solution | null }>(`/attempts/${attempt.id}/submit`, draft);
      dirty.current = false;
      setRun(null);
      setGrade(data.result);
      if (data.solution) {
        setSolved(true);
        setSolution(data.solution);
      }
    });
  };
  const showHint = async () => {
    try {
      setHints((await post<{ hints: string[] }>(`/attempts/${attempt.id}/hint`)).hints);
    } catch (e) {
      setError(message(e));
    }
  };
  const showAnswer = async () => {
    try {
      const answer = await post<Solution>(`/attempts/${attempt.id}/answer`);
      setGrade(null);
      setRun(null);
      setSolution(answer);
    } catch (e) {
      setError(message(e));
    }
  };

  const quiz = problem.type === "quiz";
  const padUsed = pad.problemId === problemId;
  const free = padUsed && pad.open;
  // 자유 입력으로 가져갈 코드. 비워 둔 빈칸은 눈에 띄게 ___로 남긴다
  const problemCode =
    solution?.code ||
    (quiz ? problem.code : problem.type === "blank" ? fillBlanks(problem.code, Array.from({ length: problem.blankCount }, (_, i) => draft.blanks?.[i] || "___")) : code);
  return (
    <div className="solver">
      <section className="solver-side">
        <nav className="tabs">
          <button aria-current={side === "problem"} onClick={() => setSide("problem")}>문제</button>
          <button aria-current={side === "guide"} onClick={() => setSide("guide")}>설명</button>
          <button aria-current={side === "compare"} onClick={() => setSide("compare")}>{"예시 코드"}</button>
        </nav>
        {side !== "problem" && <TopicPanel id={problem.topic.id} view={side} lang={lang} />}
        <div hidden={side !== "problem"}>
          <p className="crumbs">
            <Link to={`/topic/${problem.topic.id}`}>{problem.topic.title}</Link> · {LANG_NAME[lang]} · {TYPE_NAME[problem.type]}
          </p>
          <h1>{problem.title}</h1>
          <Markdown text={problem.prompt} />
          {problem.from && (
            <>
              <h3>{LANG_NAME[problem.from.lang]} 코드</h3>
              <CodeView code={problem.from.code} lang={problem.from.lang} />
            </>
          )}
          {problem.sampleOutput && (
            <details open={!!problem.sampleInput}>
              <summary>{problem.sampleInput ? "입력과 출력 예시" : "기대하는 출력"}</summary>
              {problem.sampleInput && <><h4>입력</h4><pre className="code">{problem.sampleInput.trimEnd()}</pre><h4>출력</h4></>}
              <pre className="code">{problem.sampleOutput.trimEnd()}</pre>
            </details>
          )}
          {problem.timeLimitMs && <p className="muted">제한 시간 {(problem.timeLimitMs / 1000).toFixed(1)}초 ({LANG_NAME[lang]} 기준)</p>}
          {hints.length > 0 && (
            <ol className="hints">
              {hints.map((h) => <li key={h}><Inline text={h} /></li>)}
            </ol>
          )}
          {!finished && (
            <div className="actions">
              {problem.hintCount > hints.length && <button onClick={showHint}>힌트 {hints.length + 1}/{problem.hintCount}</button>}
              <button onClick={showAnswer}>정답 보기</button>
            </div>
          )}
        </div>
      </section>

      <section className="solver-main">
        <nav className="tabs">
          <button aria-current={!free} onClick={() => setPad({ ...pad, open: false })}>문제 풀기</button>
          <button aria-current={free} onClick={() => setPad({ problemId, open: true })}>자유 입력</button>
        </nav>
        {controls?.(free)}
        {padUsed && <FreePad key={`${problemId}:${lang}`} problemId={problemId} lang={lang} problemCode={problemCode} sampleInput={problem.sampleInput} guided={!quiz} active={free} />}
        {!free && (
          <>
            {quiz ? (
              <>
                <CodeView code={problem.code} lang={lang} />
                <fieldset className="choices" disabled={finished}>
                  <legend className="sr-only">답 고르기</legend>
                  {problem.choices!.map((choice, i) => (
                    <label key={choice} className={finished && i === solution.choice ? "choice right" : "choice"}>
                      <input type="radio" name="choice" checked={draft.choice === i} onChange={() => change({ choice: i })} />
                      <span>{choice}</span>
                    </label>
                  ))}
                </fieldset>
              </>
            ) : problem.type === "blank" ? (
              <BlankCode code={problem.code} lang={lang} values={draft.blanks ?? []} onChange={(blanks) => change({ blanks })} onSubmit={submit} disabled={finished} />
            ) : (
              <Editor lang={lang} value={draft.code ?? ""} onChange={(c) => change({ code: c })} onRun={runCode} guide={{ ...guide, onShown: tellAssisted }} readOnly={finished} />
            )}

            <div className="toolbar">
              {!finished && (
                <button className="primary" onClick={submit} disabled={!!busy || (quiz && draft.choice === undefined)}>
                  {busy === "grade" ? "채점 중…" : "채점"}
                </button>
              )}
              {!quiz && <button onClick={runCode} disabled={!!busy} title="Ctrl 또는 ⌘ + Enter">{busy === "run" ? "실행 중…" : "▶ 실행"}</button>}
              {!finished && !quiz && <button onClick={() => change(emptyDraft(problem))} disabled={!!busy}>초기화</button>}
              {!quiz && problem.type !== "blank" && <GuidePicker value={guide.level} onChange={setLevel} title="치는 동안 이어질 답을 흐리게 보여줍니다. Tab을 누르면 한 줄씩 들어갑니다. 추천을 보고 맞히면 힌트를 본 것으로 셉니다" />}
            </div>
            {!quiz && problem.sampleInput && (
              <details>
                <summary>실행할 때 넣을 입력값</summary>
                <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={5} spellCheck={false} aria-label="입력값" />
              </details>
            )}

            <div ref={results} aria-live="polite">
              {error && <p className="error">{error}</p>}
              {grade && <GradeOutput result={grade} />}
              {run && <RunOutput result={run} />}
              {solution && (
                <div className="solution">
                  <h3>{solved ? "해설" : "정답"}</h3>
                  {!solved && solution.blanks.length > 0 && <p>{solution.blanks.map((b, i) => <code key={i} className="answer">{b}</code>)}</p>}
                  {!solved && quiz && <p>{problem.choices![solution.choice!]}</p>}
                  <Markdown text={solution.explain} />
                  {solution.code && (
                    <details open={!solved && solution.blanks.length === 0}>
                      <summary>모범 답안</summary>
                      <CodeView code={solution.code} lang={lang} />
                    </details>
                  )}
                  <div className="actions">
                    {after ? after(() => setRound((r) => r + 1)) : <button onClick={() => setRound((r) => r + 1)}>다시 풀기</button>}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function TopicPanel({ id, view, lang }: { id: string; view: "guide" | "compare"; lang: string }) {
  const { data, error, reload } = useData<TopicDetail>(`/topics/${id}`);
  if (!data) return <Loading error={error} retry={reload} />;
  if (view === "compare") return <Compare items={data.compare} first={lang} />;
  return <Markdown text={data.menu === "syntax" && data.langs.length > 1 ? focusGuide(data.guide, lang) : data.guide} />;
}
