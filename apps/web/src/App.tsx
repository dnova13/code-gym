import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import { ApiError, authChanged, get, message, post, type Me } from "./api.ts";
import { GuideDefault, GuideDefaultPicker } from "./guideLevel.tsx";
import { LANGS } from "./lang.ts";
import { LangOrder } from "./langOrder.tsx";
import { Admin } from "./pages/Admin.tsx";
import { Home } from "./pages/Home.tsx";
import { Login } from "./pages/Login.tsx";
import { PasswordForm } from "./pages/Password.tsx";
import { Play } from "./pages/Play.tsx";
import { Profile } from "./pages/Profile.tsx";
import { Quick } from "./pages/Quick.tsx";
import { Solve } from "./pages/Solve.tsx";
import { TopicPage } from "./pages/Topic.tsx";
import { Topics } from "./pages/Topics.tsx";
import { Loading } from "./ui.tsx";

export function App() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [error, setError] = useState("");
  const refresh = useCallback(() => {
    get<Me>("/me").then(
      (user) => {
        setError("");
        setMe(user);
      },
      (e: unknown) => {
        if (e instanceof ApiError && e.status === 401) setMe(null);
        else setError(message(e));
      },
    );
  }, []);
  useEffect(() => {
    refresh();
    // /me 자신이 401을 받아도 알림이 오므로, 이미 로그아웃된 상태면 다시 묻지 않는다
    const onChange = () => setMe((current) => (current ? (refresh(), current) : (current ?? null)));
    authChanged.addEventListener("change", onChange);
    return () => authChanged.removeEventListener("change", onChange);
  }, [refresh]);

  const codeSize = me?.codeSize;
  useLayoutEffect(() => {
    if (codeSize) document.documentElement.style.setProperty("--code-size", `${codeSize}px`);
  }, [codeSize]);

  // 서버가 아직 켜지는 중일 수 있으니 연결될 때까지 스스로 다시 시도한다
  useEffect(() => {
    if (!error) return;
    const timer = setInterval(refresh, 2000);
    return () => clearInterval(timer);
  }, [error, refresh]);

  if (error) return <Loading error={`${error}. 다시 연결하고 있습니다.`} retry={refresh} />;
  if (me === undefined) return <Loading />;
  if (me === null) return <Login onLogin={setMe} />;
  if (me.mustChange) {
    return (
      <main className="gate">
        <div className="panel">
          <h1>새 비밀번호 정하기</h1>
          <p className="muted">첫 비밀번호를 바꿔야 시작할 수 있습니다.</p>
          <PasswordForm onDone={refresh} />
        </div>
      </main>
    );
  }
  const logout = () => post("/logout").finally(() => setMe(null));
  return (
    <LangOrder value={me.langOrder ?? LANGS}>
      <GuideDefault value={{ level: me.guideLevel, onSaved: (guideLevel) => setMe({ ...me, guideLevel }) }}>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <header className="top-nav">
            <NavLink to="/" className="brand">code-gym</NavLink>
            <nav>
              <NavLink to="/syntax">문법</NavLink>
              <NavLink to="/algorithm">알고리즘</NavLink>
              <NavLink to="/ai-data">AI·데이터</NavLink>
              <NavLink to="/play">스크립트</NavLink>
              <NavLink to="/quick">⚡ 속성</NavLink>
            </nav>
            <nav className="account">
              <GuideDefaultPicker />
              {me.role === "admin" && <NavLink to="/admin">관리자</NavLink>}
              <NavLink to="/profile">{me.username}</NavLink>
              <button className="link" onClick={logout}>로그아웃</button>
            </nav>
          </header>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/syntax" element={<Topics key="syntax" menu="syntax" />} />
            <Route path="/algorithm" element={<Topics key="algorithm" menu="algorithm" />} />
            <Route path="/ai-data" element={<Topics key="ai-data" menu="ai-data" />} />
            <Route path="/topic/:id" element={<TopicPage />} />
            <Route path="/solve" element={<Solve />} />
            <Route path="/play" element={<Play />} />
            <Route path="/quick" element={<Quick />} />
            <Route path="/profile" element={<Profile me={me} onChange={setMe} />} />
            {me.role === "admin" && <Route path="/admin" element={<Admin me={me} />} />}
            <Route path="*" element={<main className="page"><h1>없는 페이지입니다</h1><NavLink to="/">홈으로</NavLink></main>} />
          </Routes>
        </BrowserRouter>
      </GuideDefault>
    </LangOrder>
  );
}
