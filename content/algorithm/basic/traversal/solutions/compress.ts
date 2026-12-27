import { readFileSync } from "node:fs";

function compress(s: string): string {
  // <solve> return "";
  let out = "";
  for (let i = 0; i < s.length; ) {
    let j = i;
    while (⟦s[j] === s[i]⟧) j++;
    out += s[i];
    if (⟦j - i⟧ > 1) out += j - i;
    ⟦i = j⟧;
  }
  return out;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const s = input[at++];
console.log(compress(s));
