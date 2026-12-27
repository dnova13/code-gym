import { Link, useNavigate, useSearchParams } from "react-router";
import { solveUrl, type CourseProblem, type Mode, type TopicDetail } from "../api.ts";
import { useData, useTitle } from "../hooks.ts";
import { useLangOrder } from "../langOrder.tsx";
import { LANG_NAME, LEVEL_NAME, load, save } from "../lang.ts";
import { Solver } from "../Solver.tsx";
import { StepNav } from "../StepNav.tsx";
import { Loading } from "../ui.tsx";

export function Solve() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const problemId = params.get("problem") ?? "";
  const lang = params.get("lang") ?? "";
  const { data: topic, error, reload } = useData<TopicDetail>(`/topics/${problemId.split("/")[0]}`);
  const current = topic?.problems.find((p) => p.id === problemId);
  const { data: course } = useData<CourseProblem[]>(`/course?${new URLSearchParams({ topic: problemId.split("/")[0]!, lang })}`);
  useTitle(current?.title ?? "문제");
  const langs = useLangOrder(current?.langs ?? []);
  if (!topic) return <Loading error={error} retry={reload} />;
  if (!current) return <Loading error="없는 문제입니다" />;

  const algorithm = current.langs.length > 1;
  const mode: Mode | null = algorithm ? ((params.get("mode") as Mode | null) ?? load<Mode>("mode", "blank")) : null;
  const go = (nextLang: string, nextMode: Mode | null) => navigate(solveUrl(problemId, nextLang, nextMode), { replace: true });

  const steps = (course ?? []).map((p) => ({ id: p.id, title: p.title, group: `${LEVEL_NAME[p.level]} · ${p.topic}`, url: solveUrl(p.id, lang, mode) }));
  const at = steps.findIndex((s) => s.id === problemId);
  const next = at < 0 ? undefined : steps[at + 1];
  return (
    <main className="workspace">
      <StepNav steps={steps} id={problemId} name="문제" />
      <Solver
        problemId={problemId}
        lang={lang}
        mode={mode}
        controls={(free) =>
          algorithm && (
            <div className="toolbar top">
              <label className="inline-field">
                언어
                <select value={lang} onChange={(e) => { save("lang", e.target.value); go(e.target.value, mode); }}>
                  {langs.map((l) => <option key={l} value={l}>{LANG_NAME[l]}</option>)}
                </select>
              </label>
              {!free && (
                <div className="chips" role="group" aria-label="풀이 방식">
                  {(["blank", "write"] as const).map((m) => (
                    <button key={m} className="chip" aria-pressed={mode === m} onClick={() => { save("mode", m); go(lang, m); }}>
                      {m === "blank" ? "빈칸 채우기" : "직접 쓰기"}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        }
        after={(retry) => (
          <>
            {next ? (
              <Link className="button primary" to={next.url}>다음 문제</Link>
            ) : (
              <Link className="button primary" to={`/topic/${topic.id}?tab=problems&lang=${lang}`}>문제 목록</Link>
            )}
            <button onClick={retry}>다시 풀기</button>
          </>
        )}
      />
    </main>
  );
}
