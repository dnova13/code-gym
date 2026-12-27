import { useState } from "react";
import { useSearchParams } from "react-router";
import type { Me } from "../api.ts";
import { CodeSizeEditor } from "../CodeSizeEditor.tsx";
import { GuideDefaultEditor } from "../guideLevel.tsx";
import { useTitle } from "../hooks.ts";
import { LangOrderEditor } from "../langOrder.tsx";
import { PasswordForm } from "./Password.tsx";

const TABS = [["", "설정"], ["editor", "편집기"], ["password", "비밀번호 변경"]];

export function Profile({ me, onChange }: { me: Me; onChange: (me: Me) => void }) {
  const [params, setParams] = useSearchParams();
  const [done, setDone] = useState(false);
  const [tab, title] = TABS.find(([id]) => id === params.get("tab")) ?? TABS[0];
  useTitle(title);
  return (
    <main className="page narrow">
      <h1>{me.username}</h1>
      <nav className="tabs">
        {TABS.map(([id, name]) => (
          <button key={id} aria-current={id === tab} onClick={() => { setDone(false); setParams(id ? { tab: id } : {}, { replace: true }); }}>{name}</button>
        ))}
      </nav>
      {tab === "editor" && (
        <>
          <h2>코드 글자 크기</h2>
          <p className="muted">편집기, 예시 코드, 빈칸 문제, 실행 결과에 모두 적용됩니다.</p>
          <CodeSizeEditor size={me.codeSize} onSaved={(codeSize) => onChange({ ...me, codeSize })} />
          <h2>추천 코드 기본 단계</h2>
          <p className="muted">코드를 치는 동안 이어질 답을 얼마나 보여 줄지 정합니다. 바꾸면 모든 언어에 바로 적용됩니다. 언어 하나만 다르게 하려면 편집기 아래에서 고르세요.</p>
          <GuideDefaultEditor />
        </>
      )}
      {tab === "password" && (
        <>
          <PasswordForm onDone={() => setDone(true)} />
          {done && <p className="success" role="status">비밀번호를 바꿨습니다. 다른 기기에서는 로그아웃됩니다.</p>}
        </>
      )}
      {tab === "" && (
        <>
          <h2>언어 순서</h2>
          <p className="muted">자주 쓰는 언어를 앞에 두세요. 끌어서 옮기거나 화살표를 누르면 바로 저장되고, 언어를 고르는 모든 화면에 적용됩니다.</p>
          <LangOrderEditor onSaved={(langOrder) => onChange({ ...me, langOrder })} />
        </>
      )}
    </main>
  );
}
