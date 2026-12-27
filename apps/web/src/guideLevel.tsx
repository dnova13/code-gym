import { createContext, useContext, useState } from "react";
import { message, put, type GuideLevel } from "./api.ts";
import { LANGS, load, save } from "./lang.ts";

export const GUIDE_LEVELS: [GuideLevel, string, string][] = [
  ["all", "전체 보기", "남은 답을 끝까지 보여 줍니다"],
  ["line", "한 줄 보기", "지금 줄의 나머지만 보여 줍니다"],
  ["word", "막힐 때만", "3초 동안 멈추면 다음 단어 하나만 보여 줍니다"],
  ["off", "안 보기", "보여 주지 않습니다"],
];

/** 추천 코드의 기본 단계 */
export const GuideDefault = createContext<{ level: GuideLevel; onSaved: (level: GuideLevel) => void }>({ level: "all", onSaved: () => {} });

/** 이 언어에서 쓸 단계. 편집기에서 따로 고르지 않았으면 기본 단계를 따른다 */
export function useGuideLevel(lang: string): [GuideLevel, (next: GuideLevel) => void] {
  const { level } = useContext(GuideDefault);
  const [, refresh] = useState(0);
  const set = (next: GuideLevel) => {
    save(`guide:${lang}`, next);
    refresh((n) => n + 1);
  };
  return [load<GuideLevel>(`guide:${lang}`, level), set];
}

/** 기본 단계를 바꾼다. 언어마다 따로 고른 단계는 지워서 모두 새 기본 단계를 따르게 한다 */
export function useGuideDefault() {
  const { level, onSaved } = useContext(GuideDefault);
  const [error, setError] = useState("");
  const change = async (next: GuideLevel) => {
    setError("");
    try {
      await put("/settings", { guideLevel: next });
      for (const lang of [...LANGS, "python-ai"]) localStorage.removeItem(`code-gym:guide:${lang}`);
      onSaved(next);
    } catch (e) {
      setError(message(e));
    }
  };
  return { level, change, error };
}

export function GuidePicker({ value, onChange, title, label = "추천 코드" }: { value: GuideLevel; onChange: (next: GuideLevel) => void; title?: string; label?: string }) {
  return (
    <label className="inline-field" title={title}>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as GuideLevel)}>
        {GUIDE_LEVELS.map(([level, name]) => <option key={level} value={level}>{name}</option>)}
      </select>
    </label>
  );
}

/** 맨 위 메뉴에 놓는 기본 단계 고르기 */
export function GuideDefaultPicker() {
  const { level, change, error } = useGuideDefault();
  return (
    <>
      <GuidePicker label="추천 코드 기본" value={level} onChange={change} title="모든 언어의 추천 코드 단계를 한 번에 바꿉니다. 언어 하나만 바꾸려면 편집기 아래에서 고르세요" />
      {error && <span className="error" role="alert">{error}</span>}
    </>
  );
}

/** 개인 설정에 놓는 기본 단계 고르기 */
export function GuideDefaultEditor() {
  const { level, change, error } = useGuideDefault();
  return (
    <fieldset className="choices">
      <legend className="sr-only">추천 코드 기본 단계</legend>
      {GUIDE_LEVELS.map(([value, name, detail]) => (
        <label key={value} className="choice">
          <input type="radio" name="guide-level" checked={level === value} onChange={() => change(value)} />
          <span>{name} <span className="muted">{detail}</span></span>
        </label>
      ))}
      {error && <p className="error" role="alert">{error}</p>}
    </fieldset>
  );
}
