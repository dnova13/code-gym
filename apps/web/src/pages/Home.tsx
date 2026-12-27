import { useState } from "react";
import { Link } from "react-router";
import { solveUrl, type Dashboard } from "../api.ts";
import { useData, useTitle } from "../hooks.ts";
import { useLangOrder } from "../langOrder.tsx";
import { LANGS, LANG_NAME, LEVEL_NAME, MENU_NAME } from "../lang.ts";
import { Loading } from "../ui.tsx";

const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);

function Meter({ label, value, total, unit, hint }: { label: string; value: number; total: number; unit: string; hint: string }) {
  return (
    <div className="meter" title={hint}>
      <span className="meter-label">{label}</span>
      <span className="track"><span className="fill" style={{ width: `${percent(value, total)}%` }} /></span>
      <span className="meter-value">{unit}</span>
    </div>
  );
}

function Activity({ days }: { days: Dashboard["activity"] }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...days.map((d) => d.count));
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const active = days.filter((d) => d.count > 0).length;
  const short = (day: string) => day.slice(5).replace("-", ".");
  const shown = hover === null ? null : days[hover];
  return (
    <>
      <p>{shown ? `${short(shown.day)} · ${shown.count}문제` : total ? `${active}일 동안 ${total}문제를 끝냈습니다` : "아직 기록이 없습니다"}</p>
      <div className="activity" onPointerLeave={() => setHover(null)}>
        {days.map((d, i) => (
          <div key={d.day} className="day" onPointerEnter={() => setHover(i)} aria-hidden>
            <div className="bar" style={{ height: d.count ? `${Math.max(6, (d.count / max) * 100)}%` : 0 }} />
          </div>
        ))}
      </div>
      <div className="axis"><span>{short(days[0].day)}</span><span>오늘</span></div>
      {total > 0 && (
        <details>
          <summary>표로 보기</summary>
          <table><tbody>{days.filter((d) => d.count).map((d) => <tr key={d.day}><th>{d.day}</th><td>{d.count}문제</td></tr>)}</tbody></table>
        </details>
      )}
    </>
  );
}

export function Home() {
  useTitle("");
  const langs = useLangOrder([...LANGS, "python-ai"]);
  const { data, error, reload } = useData<Dashboard>("/dashboard");
  if (!data) return <Loading error={error} retry={reload} />;
  const { resume, reviews, weak } = data;
  return (
    <main className="page">
      <section className="start">
        {resume ? (
          <Link className="start-card" to={solveUrl(resume.problemId, resume.lang, resume.mode)}>
            <span className="muted">이어서 풀기</span>
            <strong>{resume.title}</strong>
            <span>{resume.topicTitle} · {LANG_NAME[resume.lang]}</span>
          </Link>
        ) : (
          <Link className="start-card" to="/syntax">
            <span className="muted">시작하기</span>
            <strong>주제 고르기</strong>
            <span>설명, 비교, 문제 순서로 봅니다</span>
          </Link>
        )}
        <Link className="start-card" to="/quick">
          <span className="muted">시간이 없을 때</span>
          <strong>⚡ 속성</strong>
          <span>핵심만 5문제씩</span>
        </Link>
        <Link className="start-card" to={reviews.length ? solveUrl(reviews[0].problemId, reviews[0].lang) : "#review"} aria-disabled={!reviews.length}>
          <span className="muted">오늘 복습</span>
          <strong>{reviews.length}문제</strong>
          <span>{reviews.length ? "틀렸던 문제를 다시 풉니다" : "오늘은 복습할 것이 없습니다"}</span>
        </Link>
      </section>

      <div className="dashboard">
        <section>
          <h2>진행률</h2>
          {data.progress.map(({ menu, levels }) => (
            <div key={menu} className="meter-group">
              <h3><Link to={`/${menu}`}>{MENU_NAME[menu]}</Link></h3>
              {levels.filter((l) => l.total > 0).map((l) => (
                <Meter key={l.level} label={LEVEL_NAME[l.level]} value={l.solved} total={l.total} unit={`${l.solved}/${l.total}`} hint={`${percent(l.solved, l.total)}% 풀었습니다`} />
              ))}
            </div>
          ))}
        </section>

        <section>
          <h2>자주 틀리는 주제</h2>
          {weak.length === 0 ? <p className="muted">같은 주제를 두 번 이상 풀면 여기에 나타납니다.</p> : (
            <ul className="links">
              {weak.map((w) => (
                <li key={w.topicId + w.lang}><Link to={`/topic/${w.topicId}?tab=problems&lang=${w.lang}`}>{w.title}</Link> <span className="muted">{LANG_NAME[w.lang]}</span></li>
              ))}
            </ul>
          )}

          <h2 id="review">오늘 복습할 문제</h2>
          {reviews.length === 0 ? <p className="muted">틀린 문제는 하루 뒤부터 다시 나옵니다.</p> : (
            <ul className="links">
              {reviews.slice(0, 8).map((r) => (
                <li key={r.problemId + r.lang}><Link to={solveUrl(r.problemId, r.lang)}>{r.title}</Link> <span className="muted">{r.topicTitle} · {LANG_NAME[r.lang]}</span></li>
              ))}
              {reviews.length > 8 && <li className="muted">외 {reviews.length - 8}문제</li>}
            </ul>
          )}
        </section>

        <section>
          <h2>언어별 정답률</h2>
          {data.accuracy.length === 0 ? <p className="muted">힌트 없이 한 번에 맞힌 비율입니다. 문제를 풀면 나타납니다.</p> : (
            <>
              {langs.flatMap((lang) => data.accuracy.filter((a) => a.lang === lang)).map((a) => (
                <Meter key={a.lang} label={LANG_NAME[a.lang]} value={a.clean} total={a.total} unit={`${percent(a.clean, a.total)}%`} hint={`${a.total}번 중 ${a.clean}번을 한 번에 맞혔습니다`} />
              ))}
              <p className="muted">힌트 없이 한 번에 맞힌 비율</p>
            </>
          )}
        </section>

        <section>
          <h2>최근 4주</h2>
          <Activity days={data.activity} />
        </section>
      </div>
    </main>
  );
}
