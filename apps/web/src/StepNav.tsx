import { Link, useNavigate } from "react-router";

export interface Step {
  id: string;
  title: string;
  group: string;
  url: string;
}

/** 이전, 목록, 다음. steps의 순서대로 처음부터 끝까지 오간다 */
export function StepNav({ steps, id, name }: { steps: Step[]; id: string; name: string }) {
  const navigate = useNavigate();
  const at = steps.findIndex((s) => s.id === id);
  if (at < 0) return null;
  const top = () => scrollTo(0, 0);
  const link = (step: Step | undefined, label: string, arrow: string) =>
    step ? (
      <Link className="step" to={step.url} onClick={top} title={`${label} ${name}: ${step.title}`} aria-label={`${label} ${name}: ${step.title}`}>{arrow}</Link>
    ) : (
      <span className="step" aria-hidden="true">{arrow}</span>
    );
  const groups = [...new Set(steps.map((s) => s.group))];
  return (
    <nav className="step-nav" aria-label={`${name} 이동`}>
      {link(steps[at - 1], "이전", "←")}
      <select
        aria-label={`${name} 목록`}
        value={id}
        onChange={(e) => {
          navigate(steps.find((s) => s.id === e.target.value)!.url);
          top();
        }}
      >
        {groups.map((group) => (
          <optgroup key={group} label={group}>
            {steps.filter((s) => s.group === group).map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
          </optgroup>
        ))}
      </select>
      {link(steps[at + 1], "다음", "→")}
      <span className="muted">{at + 1}/{steps.length}</span>
    </nav>
  );
}
