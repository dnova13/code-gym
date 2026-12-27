import { useState, type FormEvent } from "react";
import { message, post, type Me } from "../api.ts";
import { useTitle } from "../hooks.ts";

export function Login({ onLogin }: { onLogin: (me: Me) => void }) {
  useTitle("로그인");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      onLogin(await post<Me>("/login", { username, password }));
    } catch (err) {
      setError(message(err));
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="gate">
      <form className="panel form" onSubmit={submit}>
        <h1 className="brand">code-gym</h1>
        <label>아이디<input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="off" autoFocus required /></label>
        <label>비밀번호<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary" disabled={busy}>{busy ? "확인 중…" : "로그인"}</button>
      </form>
    </main>
  );
}
