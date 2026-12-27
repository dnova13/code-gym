import { readFileSync } from "node:fs";

function isValid(s: string): boolean {
  // <solve> return false;
  const close: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
  const waiting: string[] = []; // 기다리는 닫는 괄호
  for (const c of s) {
    if (c in close) waiting.⟦push⟧(close[c]);
    else if (waiting.⟦pop()⟧ !== c) return false;
  }
  return waiting.length === ⟦0⟧;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const s = input[at++];
console.log(isValid(s) ? "yes" : "no");
