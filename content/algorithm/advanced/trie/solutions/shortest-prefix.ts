import { readFileSync } from "node:fs";

// <solve> function typingCost(words: string[]): number {
// <solve>   return -1;
// <solve> }
class Node {
  next = new Map<string, Node>();
  passed = 0; // 이 노드를 지나간 단어 수
}

function typingCost(words: string[]): number {
  const root = new Node();
  for (const word of words) {
    let node = root;
    for (const c of word) {
      if (!node.next.⟦has(c)⟧) node.next.set(c, new Node());
      node = node.next.get(c)!;
      ⟦node.passed++⟧;
    }
  }
  let total = 0;
  for (const word of words) {
    let node = root;
    for (const c of word) {
      node = node.next.⟦get(c)⟧!;
      ⟦total++⟧;
      if (⟦node.passed === 1⟧) break; // 여기서부터는 나 혼자다
    }
  }
  return total;
}
// <end>

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const words = Array.from({ length: n }, () => input[at++]);
console.log(typingCost(words));
