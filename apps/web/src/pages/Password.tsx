import { useState, type FormEvent } from "react";
import { message, post } from "../api.ts";

export function PasswordForm({ onDone }: { onDone: () => void }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (next !== again) return setError("새 비밀번호가 서로 다릅니다");
    setBusy(true);
    setError("");
    try {
      await post("/password", { current, next });
      setCurrent("");
      setNext("");
      setAgain("");
      onDone();
    } catch (err) {
      setError(message(err));
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="form" onSubmit={submit}>
      <label>현재 비밀번호<input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" required /></label>
      <label>새 비밀번호<input type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" minLength={8} required /></label>
      <label>새 비밀번호 확인<input type="password" value={again} onChange={(e) => setAgain(e.target.value)} autoComplete="new-password" required /></label>
      <p className="muted">8자 이상, 아이디는 넣을 수 없습니다.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="primary" disabled={busy}>비밀번호 변경</button>
    </form>
  );
}
