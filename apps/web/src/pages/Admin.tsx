import { useState, type FormEvent } from "react";
import { del, message, post, type AdminUser, type Me } from "../api.ts";
import { useData, useTitle } from "../hooks.ts";
import { Loading } from "../ui.tsx";

export function Admin({ me }: { me: Me }) {
  useTitle("관리자");
  const { data: users, error: loadError, reload } = useData<AdminUser[]>("/admin/users");
  const [name, setName] = useState("");
  const [issued, setIssued] = useState<{ username: string; password: string } | null>(null);
  const [error, setError] = useState("");

  const act = async (job: () => Promise<unknown>) => {
    setError("");
    try {
      await job();
      reload();
    } catch (e) {
      setError(message(e));
    }
  };
  const issue = (path: string, body = {}) =>
    act(async () => {
      setIssued(await post<{ username: string; password: string }>(path, body));
      setName("");
    });
  const add = (e: FormEvent) => {
    e.preventDefault();
    void issue("/admin/users", { username: name });
  };

  return (
    <main className="page">
      <h1>사용자 관리</h1>
      <p className="muted">사용자는 이 서버에서 코드를 실행할 수 있습니다. 믿을 수 있는 사람만 추가하세요.</p>
      <form className="row-form" onSubmit={add}>
        <label>새 아이디<input value={name} onChange={(e) => setName(e.target.value)} autoCapitalize="off" autoComplete="off" required /></label>
        <button className="primary">사용자 추가</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {issued && (
        <div className="notice" role="status">
          <p><strong>{issued.username}</strong>의 임시 비밀번호: <code className="secret">{issued.password}</code></p>
          <p className="muted">지금만 볼 수 있습니다. 처음 로그인하면 새 비밀번호로 바꾸게 됩니다.</p>
          <button className="small" onClick={() => setIssued(null)}>닫기</button>
        </div>
      )}
      {!users ? <Loading error={loadError} retry={reload} /> : (
        <div className="table-scroll">
          <table>
            <thead><tr><th>아이디</th><th>상태</th><th>마지막 접속</th><th>오늘 실행</th><th>관리</th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.username}{u.role === "admin" && <span className="muted"> 관리자</span>}</td>
                  <td>{u.disabled ? "중지" : u.mustChange ? "비밀번호 변경 전" : "사용 중"}</td>
                  <td>{u.lastSeenAt ? new Date(u.lastSeenAt).toLocaleString("ko-KR", { dateStyle: "medium", timeStyle: "short" }) : "없음"}</td>
                  <td>{u.runsToday}</td>
                  <td>
                    <div className="actions">
                    {u.username !== me.username && (
                      <>
                        <button className="small" onClick={() => issue(`/admin/users/${u.id}/reset`)}>비밀번호 초기화</button>
                        <button className="small" onClick={() => act(() => post(`/admin/users/${u.id}/disabled`, { disabled: !u.disabled }))}>{u.disabled ? "다시 사용" : "사용 중지"}</button>
                        <button
                          className="small danger"
                          onClick={() => confirm(`${u.username} 사용자를 삭제할까요? 학습 기록도 모두 지워지고 되돌릴 수 없습니다.`) && act(() => del(`/admin/users/${u.id}`))}
                        >
                          삭제
                        </button>
                      </>
                    )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
