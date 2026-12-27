import type { Artifact, GradeResult, RunResult } from "./api.ts";

const STATUS: Record<string, string> = { ok: "정상 종료", error: "실행 에러", timeout: "시간 초과", memory: "메모리 초과" };

function Artifacts({ items }: { items: Artifact[] }) {
  return items.map((item, i) => {
    if (item.type === "image") return <img key={i} className="plot" alt={`그래프 ${i + 1}`} src={`data:image/png;base64,${item.data}`} />;
    let table: { columns: string[]; index: string[]; rows: string[][]; total: number };
    try {
      table = JSON.parse(item.data);
    } catch {
      return null;
    }
    return (
      <div key={i} className="table-scroll">
        <table className="frame">
          <thead>
            <tr>
              <th />
              {table.columns.map((c, j) => <th key={j}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r}>
                <th>{table.index[r]}</th>
                {row.map((cell, c) => <td key={c}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {table.total > table.rows.length && <p className="muted">{table.total}줄 중 {table.rows.length}줄</p>}
      </div>
    );
  });
}

export function RunOutput({ result }: { result: RunResult }) {
  const run = result.cases[0];
  if (!result.compile.ok) {
    return (
      <div className="output">
        <p className="verdict bad">컴파일 에러</p>
        <pre>{result.compile.output}</pre>
      </div>
    );
  }
  return (
    <div className="output">
      {run && (
        <p className={run.status === "ok" ? "verdict" : "verdict bad"}>
          {STATUS[run.status]} <span className="muted">{run.timeMs}ms</span>
        </p>
      )}
      {result.compile.output && <pre className="warn">{result.compile.output}</pre>}
      {run?.stdout ? <pre>{run.stdout}</pre> : result.artifacts.length === 0 && !run?.stderr && <p className="muted">출력이 없습니다</p>}
      <Artifacts items={result.artifacts} />
      {run?.stderr && <pre className="stderr">{run.stderr}</pre>}
    </div>
  );
}

export function GradeOutput({ result }: { result: GradeResult }) {
  const failed = result.cases.findIndex((c) => !c.passed);
  const shown = failed >= 0 ? result.cases[failed] : undefined;
  return (
    <div className="output">
      {result.passed ? (
        <p className="verdict good">
          ✓ 정답입니다
          {result.cases.length > 1 && <span className="muted"> {result.cases.length}개 모두 통과, 가장 오래 걸린 것 {Math.max(...result.cases.map((c) => c.timeMs))}ms</span>}
        </p>
      ) : (
        <p className="verdict bad">
          ✗ {result.compileError ? "컴파일 에러" : shown ? "아직 아닙니다" : result.messages.length ? "조건을 확인하세요" : "틀렸습니다"}
          {result.cases.length > 1 && shown && <span className="muted"> {failed + 1}번째 입력에서 막혔습니다</span>}
        </p>
      )}
      {result.messages.map((m) => <p key={m} className="rule">{m.replaceAll("`", "")}</p>)}
      {result.compileError && <pre>{result.compileError}</pre>}
      {shown && (
        <>
          {shown.status !== "ok" && <p>{STATUS[shown.status]}</p>}
          {shown.input && <><h4>입력</h4><pre>{shown.input}</pre></>}
          <div className="diff">
            <div><h4>기대한 출력</h4><pre>{shown.expected}</pre></div>
            <div><h4>내 출력</h4><pre>{shown.actual || "(없음)"}</pre></div>
          </div>
          {shown.stderr && <pre className="stderr">{shown.stderr}</pre>}
        </>
      )}
      <Artifacts items={result.artifacts} />
    </div>
  );
}
