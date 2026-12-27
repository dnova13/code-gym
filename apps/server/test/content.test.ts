import assert from "node:assert/strict";
import { test } from "node:test";
import { answerCode, blankCode, fillBlanks, starterCode } from "../src/content.ts";
import { sameOutput, stripComments } from "../src/grade.ts";

const source = ["def f(x):", "    # <solve> pass", "    y = ⟦int⟧(x)", "    return ⟦y + 1⟧", "    # <end>", "print(f('1'))"].join("\n");

test("한 원본에서 정답, 빈칸, 직접 쓰기 코드를 만든다", () => {
  assert.equal(answerCode(source), "def f(x):\n    y = int(x)\n    return y + 1\nprint(f('1'))");
  const blank = blankCode(source);
  assert.deepEqual(blank.answers, ["int", "y + 1"]);
  assert.equal(fillBlanks(blank.code, blank.answers), answerCode(source));
  assert.equal(starterCode(source), "def f(x):\n    # 여기에 작성하세요. 바로 아래 임시 코드는 지우세요\n    pass\nprint(f('1'))");
});

test("빈칸에 $가 들어가도 그대로 넣는다", () => {
  assert.equal(fillBlanks("x = ⟦1⟧;", ["`${a}$&`"]), "x = `${a}$&`;");
});

test("출력 비교: 줄 끝 공백과 마지막 줄바꿈은 무시하고 내용은 엄격하게", () => {
  assert.ok(sameOutput("1 \r\n2\n\n", "1\n2", "exact"));
  assert.ok(!sameOutput("1 2", "1\n2", "exact"));
  assert.ok(!sameOutput(" 1\n  2", "1\n2", "exact"));
  assert.ok(!sameOutput("0.30000001", "0.3", "exact"));
  assert.ok(sameOutput("0.30000001 a", "0.3 a", "float"));
  assert.ok(!sameOutput("0.31", "0.3", "float"));
  assert.ok(!sameOutput("nan", "0.3", "float"));
});

test("주석은 지우고 문자열 속 기호는 남긴다", () => {
  assert.equal(stripComments('s = "a # b"  # int(x)', "python").trimEnd(), 's = "a # b"');
  const c = stripComments('char *u = "http://x"; // strtol\n/* strtol */ int a;', "c");
  assert.ok(c.includes("http://x") && c.includes("int a;") && !c.includes("strtol"));
});
