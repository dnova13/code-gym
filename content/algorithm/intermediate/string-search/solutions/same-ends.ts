import { readFileSync } from "node:fs";

function sameEnds(s: string): number[] {
  // <solve> return [];
  const fail = [0]; // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
  for (let i = 1, k = 0; i < s.length; i++) {
    while (k > 0 && s[i] !== s[k]) k = ⟦fail[k - 1]⟧;
    if (s[i] === s[k]) k++;
    fail.push(k);
  }
  const sizes: number[] = [];
  for (let size = ⟦s.length⟧; ⟦size > 0⟧; size = ⟦fail[size - 1]⟧) { // 가장 긴 것 안에서 다시 가장 긴 것
    sizes.push(size);
  }
  return sizes;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const s = input[at++];
console.log(sameEnds(s).join(" "));
