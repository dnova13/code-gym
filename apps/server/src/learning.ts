import type { LearningConfig } from "./config.ts";

export const DAY_MS = 24 * 60 * 60 * 1000;

/** 한 번에 맞힘 0, 힌트나 추천 코드를 봤거나 틀렸다가 맞힘 0.5, 못 맞혔거나 정답을 봄 1 */
export function scoreAttempt(a: { solved: boolean; wrongCount: number; hintCount: number }): number {
  if (!a.solved) return 1;
  return a.wrongCount > 0 || a.hintCount > 0 ? 0.5 : 0;
}

export interface FinishedAttempt {
  topicId: string;
  lang: string;
  score: number;
  finishedAt: number;
}

export interface TopicStat {
  topicId: string;
  lang: string;
  count: number;
  /** 최근 기록의 평균. 높을수록 자주 틀린다 */
  average: number;
  lastAt: number;
  weak: boolean;
}

export const topicKey = (topicId: string, lang: string) => `${topicId}|${lang}`;

/** "언어 + 주제" 단위로 최근 기록을 모은다 */
export function topicStats(attempts: FinishedAttempt[], cfg: LearningConfig): Map<string, TopicStat> {
  const groups = new Map<string, FinishedAttempt[]>();
  for (const attempt of attempts) {
    const key = topicKey(attempt.topicId, attempt.lang);
    const group = groups.get(key);
    if (group) group.push(attempt);
    else groups.set(key, [attempt]);
  }
  const stats = new Map<string, TopicStat>();
  for (const [key, group] of groups) {
    group.sort((a, b) => b.finishedAt - a.finishedAt);
    const recent = group.slice(0, cfg.weak.recentAttempts);
    const average = recent.reduce((sum, a) => sum + a.score, 0) / recent.length;
    const first = group[0]!;
    stats.set(key, {
      topicId: first.topicId,
      lang: first.lang,
      count: group.length,
      average,
      lastAt: first.finishedAt,
      weak: group.length >= cfg.weak.minAttempts && average >= cfg.weak.minAverage,
    });
  }
  return stats;
}

export interface QuickCandidate {
  problemId: string;
  topicId: string;
  lang: string;
  blank: boolean;
  /** 마지막으로 끝낸 시각. 안 풀었으면 0 */
  lastAt: number;
}

export type QuickReason = "weak" | "stale" | "fresh" | "core";

/** 속성 모드 문제 고르기: 자주 틀리는 주제 → 오래 안 본 주제 → 안 풀어본 주제 → 나머지 */
export function pickQuick(
  candidates: QuickCandidate[],
  stats: Map<string, TopicStat>,
  exclude: Set<string>,
  now: number,
  cfg: LearningConfig,
): (QuickCandidate & { reason: QuickReason })[] {
  const picked: (QuickCandidate & { reason: QuickReason })[] = [];
  const used = new Set(exclude);
  const statOf = (c: QuickCandidate) => stats.get(topicKey(c.topicId, c.lang));

  // 빈칸을 먼저, 그다음 오래전에 푼 것부터 낸다. 같으면 원래 순서를 지킨다
  const ordered = candidates
    .map((c, i) => ({ c, i }))
    .sort((a, b) => Number(b.c.blank) - Number(a.c.blank) || a.c.lastAt - b.c.lastAt || a.i - b.i)
    .map(({ c }) => c);

  const take = (limit: number, reason: QuickReason, pool: QuickCandidate[]) => {
    const perTopic = new Map<string, number>();
    while (limit > 0 && picked.length < cfg.quick.size) {
      // 한 주제에 몰리지 않도록 덜 뽑힌 주제부터 고른다
      let best: QuickCandidate | undefined;
      let bestCount = Infinity;
      for (const c of pool) {
        if (used.has(c.problemId)) continue;
        const count = perTopic.get(c.topicId) ?? 0;
        if (count < bestCount) [best, bestCount] = [c, count];
      }
      if (!best) return;
      used.add(best.problemId);
      perTopic.set(best.topicId, bestCount + 1);
      picked.push({ ...best, reason });
      limit--;
    }
  };

  const weak = ordered
    .filter((c) => statOf(c)?.weak)
    .sort((a, b) => statOf(b)!.average - statOf(a)!.average);
  const staleBefore = now - cfg.staleDays * DAY_MS;
  const stale = ordered
    .filter((c) => (statOf(c)?.lastAt ?? Infinity) < staleBefore)
    .sort((a, b) => statOf(a)!.lastAt - statOf(b)!.lastAt);

  take(cfg.quick.weak, "weak", weak);
  take(cfg.quick.stale, "stale", stale);
  take(cfg.quick.fresh, "fresh", ordered.filter((c) => !statOf(c)));
  take(cfg.quick.size, "core", ordered);
  return picked;
}

export interface ReviewState {
  stage: number;
  dueAt: number;
}

/** 다음 복습 날짜. null이면 복습 목록에서 뺀다 */
export function nextReview(current: ReviewState | undefined, score: number, now: number, cfg: LearningConfig): ReviewState | null {
  const days = cfg.reviewIntervalsDays;
  if (score > 0) return { stage: 0, dueAt: now + days[0]! * DAY_MS };
  if (!current) return null;
  if (current.dueAt > now) return current; // 복습일 전에 다시 맞힌 것은 단계를 올리지 않는다
  const stage = current.stage + 1;
  const wait = days[stage];
  return wait === undefined ? null : { stage, dueAt: now + wait * DAY_MS };
}

export function dayKey(time: number, timezone: string): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: timezone }).format(time);
}
