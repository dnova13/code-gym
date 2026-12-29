import assert from "node:assert/strict";
import { test } from "node:test";
import { fixPythonIndent } from "../../web/src/pythonIndent.ts";

test("이유 없이 더 들어간 줄을 위 줄에 맞춘다", () => {
  assert.equal(fixPythonIndent("a = 1\n  print(a)\n"), "a = 1\nprint(a)\n");
  assert.equal(fixPythonIndent("for x in y:\n    a()\n      b()\n    c()\nd()"), "for x in y:\n    a()\n    b()\n    c()\nd()");
  assert.equal(fixPythonIndent("x = 1\n  if x:\n      a()\n  b()"), "x = 1\nif x:\n    a()\nb()");
});

test("조금 어긋난 줄은 가까운 블록에 맞춘다", () => {
  assert.equal(fixPythonIndent("if x:\n    a()\n   b()"), "if x:\n    a()\n    b()");
  assert.equal(fixPythonIndent("if x:\n    a()\n else:\n    b()"), "if x:\n    a()\nelse:\n    b()");
});

test("어느 블록인지 알 수 없으면 고치지 않는다", () => {
  assert.equal(fixPythonIndent("if x:\na()"), null);
  assert.equal(fixPythonIndent("if x:\n    a()\n  b()"), null);
});

test("여러 줄 문자열, 괄호 안, 이어지는 줄, 주석은 건드리지 않는다", () => {
  assert.equal(fixPythonIndent("s = '''\n  keep\n'''\n  t = (1,\n   2)\n"), "s = '''\n  keep\n'''\nt = (1,\n   2)\n");
  assert.equal(fixPythonIndent("d = {'a': 1}  # 아님:\n  print(d)"), "d = {'a': 1}  # 아님:\nprint(d)");
  const right = "def f(\n    a,\n):\n    return a  # x:\n\nx = 1 + \\\n    2\nf(x)";
  assert.equal(fixPythonIndent(right), right);
});
