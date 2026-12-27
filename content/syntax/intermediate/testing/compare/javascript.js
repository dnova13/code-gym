import assert from "node:assert/strict";
import { test } from "node:test";

function grade(score) {
  if (score < 0 || score > 100) throw new RangeError("점수는 0~100");
  return score >= 90 ? "A" : score >= 80 ? "B" : "C";
}

for (const [score, want] of [[100, "A"], [90, "A"], [89, "B"], [80, "B"], [0, "C"]]) {
  test(`${score}점은 ${want}`, () => assert.equal(grade(score), want)); // 경계를 꼭 넣는다
}

test("넘친 점수는 예외", () => {
  assert.throws(() => grade(101), RangeError);
});
test("비동기 테스트는 await를 붙인다", async () => {
  assert.equal(await Promise.resolve(1), 1);
});
