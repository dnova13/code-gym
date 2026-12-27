import assert from "node:assert/strict";
import { test } from "node:test";

function grade(score: number): "A" | "B" | "C" {
  if (score < 0 || score > 100) throw new RangeError("점수는 0~100");
  return score >= 90 ? "A" : score >= 80 ? "B" : "C";
}

const cases: [number, string][] = [[100, "A"], [90, "A"], [89, "B"], [80, "B"], [0, "C"]];
for (const [score, want] of cases) {
  test(`${score}점은 ${want}`, () => assert.equal(grade(score), want)); // 경계를 꼭 넣는다
}

test("넘친 점수는 예외", () => {
  assert.throws(() => grade(101), RangeError);
});
test("객체는 deepEqual로", () => {
  assert.deepEqual({ a: [1] }, { a: [1] });
});
