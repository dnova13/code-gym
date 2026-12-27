import { readFileSync } from "node:fs";

/** fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이 */
function failTable(s: string): number[] {
  const fail = [0];
  for (let i = 1, k = 0; i < s.length; i++) {
    while (k > 0 && s[i] !== s[k]) k = fail[k - 1];
    if (s[i] === s[k]) k++;
    fail.push(k);
  }
  return fail;
}

function countWord(text: string, word: string): number {
  // <solve> return -1;
  const fail = failTable(word);
  let [k, count] = [0, 0]; // k: 지금까지 맞은 글자 수
  for (const c of text) {
    while (k > 0 && ⟦c !== word[k]⟧) k = ⟦fail[k - 1]⟧; // text는 되돌아가지 않고 word만 당긴다
    if (c === word[k]) k++;
    if (⟦k === word.length⟧) {
      count++;
      k = ⟦fail[k - 1]⟧; // 겹쳐서 나오는 것도 찾으려고 이어 간다
    }
  }
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const text = input[at++];
const word = input[at++];
console.log(countWord(text, word));
