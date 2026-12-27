import assert from "node:assert/strict";
import { test } from "node:test";
import { focusGuide } from "../../web/src/focus.ts";

const guide = `한 줄 설명

## 문법

| 언어 | 문법 |
|---|---|
| Java | \`a\` |
| TypeScript, JavaScript | \`b\` |
| C | \`c\` |
| C++ | \`d\` |

## 자주 하는 실수

- **Java의 \`==\`는 주소를 비교합니다.** 설명
- **Go에는 예외가 없습니다.** Java와 다릅니다.
- **범위의 끝을 확인하세요.** 설명

## C만 보는 내용

- **C에서는 직접 해제합니다.**
`;

test("고른 언어의 줄과 언어 이름이 없는 줄만 남긴다", () => {
  const java = focusGuide(guide, "java");
  assert.match(java, /\| Java \|/);
  assert.doesNotMatch(java, /JavaScript|\| C \||C\+\+|Go에는|직접 해제|C만 보는/);
  assert.match(java, /주소를 비교/);
  assert.match(java, /범위의 끝/);
  assert.match(java, /\| 언어 \| 문법 \|\n\|---\|---\|/);
});

test("C와 C++, Java와 JavaScript를 구분한다", () => {
  assert.match(focusGuide(guide, "c"), /\| C \|/);
  assert.doesNotMatch(focusGuide(guide, "c"), /\| C\+\+ \|/);
  assert.match(focusGuide(guide, "javascript"), /TypeScript, JavaScript/);
  assert.doesNotMatch(focusGuide(guide, "javascript"), /\| Java \|/);
});
