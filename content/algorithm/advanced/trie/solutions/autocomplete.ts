import { readFileSync } from "node:fs";

// <solve> function countPrefixes(words: string[], asked: string[]): number[] {
// <solve>   return [];
// <solve> }
class TrieNode {
  next = new Map<string, TrieNode>();
  count = 0; // 여기를 지나간 단어의 수
}

function countPrefixes(words: string[], asked: string[]): number[] {
  const root = new TrieNode();
  for (const word of words) {
    let node = root;
    for (const c of word) {
      const child = node.next.get(c) ?? ⟦new TrieNode()⟧;
      node.next.⟦set(c, child)⟧;
      node = child;
      ⟦node.count++⟧;
    }
  }
  return asked.map((prefix) => {
    let node: TrieNode | undefined = root;
    for (const c of prefix) node = node⟦?.⟧next.get(c);
    return ⟦node?.count ?? 0⟧;
  });
}
// <end>

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const q = next();
const words = Array.from({ length: n }, () => input[at++]);
const asked = Array.from({ length: q }, () => input[at++]);
console.log(countPrefixes(words, asked).join("\n"));
