import { readFileSync } from "node:fs";

function countGroups(words: string[]): number {
  // <solve> return -1;
  const keys = new ⟦Set⟧<string>();
  for (const w of words) {
    keys.add([...w].⟦sort()⟧.join(""));
  }
  return keys.⟦size⟧;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const words = Array.from({ length: n }, () => input[at++]);
console.log(countGroups(words));
