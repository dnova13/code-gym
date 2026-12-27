import { readFileSync } from "node:fs";

function circleOut(n: number, k: number): number[] {
  // <solve> return [];
  const next = Array.from({ length: n }, (_, i) => ⟦(i + 1) % n⟧); // 마지막은 처음으로 이어진다
  const order: number[] = [];
  let prev = n - 1;
  while (order.length < n) {
    for (let step = 1; step < k; step++) prev = ⟦next[prev]⟧;
    const gone = next[prev];
    next[prev] = ⟦next[gone]⟧; // 건너뛰게 이으면 빠진다
    order.push(gone + 1);
  }
  return order;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const k = next();
console.log(circleOut(n, k).join(" "));
