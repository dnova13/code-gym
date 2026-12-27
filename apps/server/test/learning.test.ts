import assert from "node:assert/strict";
import { test } from "node:test";
import { learning as cfg } from "../src/config.ts";
import { DAY_MS, dayKey, nextReview, pickQuick, scoreAttempt, topicStats, type FinishedAttempt, type QuickCandidate } from "../src/learning.ts";

const NOW = Date.UTC(2026, 0, 31);
const attempt = (topicId: string, score: number, daysAgo = 0): FinishedAttempt => ({ topicId, lang: "go", score, finishedAt: NOW - daysAgo * DAY_MS });

test("점수: 한 번에 맞힘 0, 틀렸거나 힌트를 봄 0.5, 못 맞힘 1", () => {
  assert.equal(scoreAttempt({ solved: true, wrongCount: 0, hintCount: 0 }), 0);
  assert.equal(scoreAttempt({ solved: true, wrongCount: 1, hintCount: 0 }), 0.5);
  assert.equal(scoreAttempt({ solved: true, wrongCount: 0, hintCount: 2 }), 0.5);
  assert.equal(scoreAttempt({ solved: false, wrongCount: 0, hintCount: 0 }), 1);
});

test("한 번만 틀린 주제는 자주 틀리는 주제가 아니다", () => {
  assert.equal(topicStats([attempt("a", 1)], cfg).get("a|go")!.weak, false);
  assert.equal(topicStats([attempt("a", 1), attempt("a", 0, 1)], cfg).get("a|go")!.weak, true);
});

test("최근 5번만 보므로 잘하게 되면 목록에서 빠진다", () => {
  const old = Array.from({ length: 5 }, (_, i) => attempt("a", 1, 20 + i));
  const recent = Array.from({ length: 5 }, (_, i) => attempt("a", 0, i));
  const stat = topicStats([...old, ...recent], cfg).get("a|go")!;
  assert.equal(stat.average, 0);
  assert.equal(stat.weak, false);
});

test("같은 주제라도 언어가 다르면 따로 센다", () => {
  const stats = topicStats([attempt("a", 1), { ...attempt("a", 1), lang: "java" }], cfg);
  assert.equal(stats.size, 2);
  assert.ok([...stats.values()].every((s) => !s.weak));
});

const candidate = (topicId: string, n: number, extra: Partial<QuickCandidate> = {}): QuickCandidate => ({
  problemId: `${topicId}/${n}`, topicId, lang: "go", blank: false, lastAt: 0, ...extra,
});

test("속성: 자주 틀리는 3, 오래된 1, 안 푼 1로 뽑는다", () => {
  const candidates = ["weak1", "weak2", "old", "new", "good"].flatMap((t) => [1, 2, 3].map((n) => candidate(t, n)));
  const stats = topicStats(
    [attempt("weak1", 1), attempt("weak1", 1), attempt("weak2", 1), attempt("weak2", 0.5), attempt("old", 0, 30), attempt("good", 0), attempt("good", 0)],
    cfg,
  );
  const picked = pickQuick(candidates, stats, new Set(), NOW, cfg);
  assert.deepEqual(picked.map((p) => [p.topicId, p.reason]), [
    ["weak1", "weak"], ["weak2", "weak"], ["weak1", "weak"], ["old", "stale"], ["new", "fresh"],
  ]);
});

test("속성: 기록이 없어도 5개를 채우고, 이미 낸 문제는 빼고, 빈칸을 먼저 낸다", () => {
  const candidates = ["a", "b"].flatMap((t) => [1, 2, 3].map((n) => candidate(t, n, { blank: n === 3 })));
  const first = pickQuick(candidates, new Map(), new Set(), NOW, cfg);
  assert.equal(first.length, 5);
  assert.equal(first[0]!.problemId, "a/3");
  const second = pickQuick(candidates, new Map(), new Set(first.map((p) => p.problemId)), NOW, cfg);
  assert.equal(second.length, 1);
  assert.equal(new Set([...first, ...second].map((p) => p.problemId)).size, 6);
});

test("복습: 틀리면 1일 뒤, 맞힐 때마다 3, 7, 14일, 다 맞히면 졸업", () => {
  let state = nextReview(undefined, 1, NOW, cfg);
  assert.deepEqual(state, { stage: 0, dueAt: NOW + DAY_MS });
  for (const days of [3, 7, 14]) {
    const now: number = state!.dueAt;
    state = nextReview(state!, 0, now, cfg);
    assert.equal(state!.dueAt, now + days * DAY_MS);
  }
  assert.equal(nextReview(state!, 0, state!.dueAt, cfg), null);
});

test("복습: 중간에 틀리면 처음부터, 미리 맞힌 것은 그대로, 한 번에 맞힌 새 문제는 넣지 않는다", () => {
  const state = { stage: 2, dueAt: NOW };
  assert.equal(nextReview(state, 0.5, NOW, cfg)!.stage, 0);
  assert.equal(nextReview({ stage: 2, dueAt: NOW + 1 }, 0, NOW, cfg)!.stage, 2);
  assert.equal(nextReview(undefined, 0, NOW, cfg), null);
});

test("날짜는 한국 시간 기준으로 바뀐다", () => {
  assert.equal(dayKey(Date.UTC(2026, 0, 1, 14, 59), "Asia/Seoul"), "2026-01-01");
  assert.equal(dayKey(Date.UTC(2026, 0, 1, 15, 0), "Asia/Seoul"), "2026-01-02");
});
