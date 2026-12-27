import { useMemo, useState } from "react";
import { parse } from "yaml";

interface Step {
  cells: (number | string)[];
  text: string;
  /** true면 배열을 나무 모양으로 그린다 */
  tree?: boolean;
  lo?: number;
  hi?: number;
  mid?: number;
  active?: number[];
  done?: number[];
}

function cellClass(step: Step, i: number): string {
  if (step.done?.includes(i)) return "cell done";
  if (step.active?.includes(i) || step.mid === i) return "cell active";
  const out = step.lo !== undefined && step.hi !== undefined && (i < step.lo || i > step.hi);
  return out ? "cell out" : "cell";
}

function Row({ step }: { step: Step }) {
  // 끝을 포함하지 않는 방식이면 hi가 마지막 칸 바로 뒤를 가리킬 수 있다
  const width = Math.max(step.cells.length, (step.hi ?? 0) + 1);
  return (
    <div className="step-row" style={{ gridTemplateColumns: `repeat(${width}, minmax(30px, 46px))` }}>
      {Array.from({ length: width }, (_, i) => (
        <div key={i} className="step-slot">
          <div className={i < step.cells.length ? cellClass(step, i) : "cell ghost"}>{step.cells[i] ?? ""}</div>
          <div className="pointer">
            {[["lo", step.lo], ["mid", step.mid], ["hi", step.hi]].filter(([, at]) => at === i).map(([name]) => <span key={name}>{name}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}

function Tree({ step }: { step: Step }) {
  const depth = Math.floor(Math.log2(step.cells.length)) + 1;
  const width = 2 ** (depth - 1) * 56;
  const position = (i: number) => {
    const level = Math.floor(Math.log2(i + 1));
    const count = 2 ** level;
    return { x: ((i + 1 - count + 0.5) * width) / count, y: 22 + level * 54 };
  };
  return (
    <svg className="step-tree" viewBox={`0 0 ${width} ${depth * 54 - 8}`} style={{ maxWidth: width }} role="img" aria-label={`힙: ${step.cells.join(", ")}`}>
      {step.cells.map((_, i) => {
        if (i === 0) return null;
        const [a, b] = [position(i), position((i - 1) >> 1)];
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
      })}
      {step.cells.map((value, i) => {
        const { x, y } = position(i);
        return (
          <g key={i} className={cellClass(step, i)}>
            <circle cx={x} cy={y} r="18" />
            <text x={x} y={y + 5}>{value}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** 알고리즘이 진행되는 모습을 한 단계씩 넘겨 본다 */
export function StepViewer({ source }: { source: string }) {
  const steps = useMemo(() => parse(source) as Step[], [source]);
  const [at, setAt] = useState(0);
  const step = steps[at];
  return (
    <figure className="steps">
      {step.tree && <Tree step={step} />}
      <Row step={step} />
      <figcaption aria-live="polite">{step.text}</figcaption>
      <div className="steps-nav">
        <button className="small" onClick={() => setAt(at - 1)} disabled={at === 0}>이전</button>
        <span className="muted">{at + 1} / {steps.length}</span>
        <button className="small" onClick={() => setAt(at + 1)} disabled={at === steps.length - 1}>다음</button>
      </div>
    </figure>
  );
}
