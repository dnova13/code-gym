import { useState } from "react";
import { message, put } from "./api.ts";
import { CodeView } from "./CodeView.tsx";

const SIZES = [11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24];
const DEFAULT = 13;
const SAMPLE = `def greet(name):
    # 고른 크기로 이렇게 보입니다
    return f"안녕, {name}!"`;

/** 코드 글자 크기를 고른다. 고르면 바로 저장한다 */
export function CodeSizeEditor({ size, onSaved }: { size: number; onSaved: (size: number) => void }) {
  const [error, setError] = useState("");
  const change = async (next: number) => {
    setError("");
    try {
      await put("/settings", { codeSize: next });
      onSaved(next);
    } catch (e) {
      setError(message(e));
    }
  };
  return (
    <>
      <label className="inline-field">
        글자 크기
        <select value={size} onChange={(e) => change(Number(e.target.value))}>
          {SIZES.map((s) => <option key={s} value={s}>{s}px{s === DEFAULT && " (기본)"}</option>)}
        </select>
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <CodeView code={SAMPLE} lang="python" />
    </>
  );
}
