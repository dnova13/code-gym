import { useState } from "react";
import type { Me } from "../api.ts";
import { useTitle } from "../hooks.ts";
import { PasswordForm } from "./Password.tsx";

export function Profile({ me }: { me: Me }) {
  useTitle("프로필");
  const [done, setDone] = useState(false);
  return (
    <main className="page narrow">
      <h1>{me.username}</h1>
      <h2>비밀번호 변경</h2>
      <PasswordForm onDone={() => setDone(true)} />
      {done && <p className="success" role="status">비밀번호를 바꿨습니다. 다른 기기에서는 로그아웃됩니다.</p>}
    </main>
  );
}
