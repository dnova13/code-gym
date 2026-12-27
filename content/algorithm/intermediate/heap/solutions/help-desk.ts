import { readFileSync } from "node:fs";

/** 가장 작은 값이 먼저 나오는 힙 */
class MinHeap {
  private items: number[] = [];
  get size(): number {
    return this.items.length;
  }
  get top(): number {
    return this.items[0];
  }
  push(value: number): void {
    const a = this.items;
    let i = a.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (a[parent] <= a[i]) break;
      [a[parent], a[i]] = [a[i], a[parent]];
      i = parent;
    }
  }
  pop(): number {
    const a = this.items;
    const top = a[0];
    const last = a.pop()!;
    if (a.length === 0) return top;
    a[0] = last;
    for (let i = 0; ; ) {
      let child = 2 * i + 1;
      if (child >= a.length) break;
      if (child + 1 < a.length && a[child + 1] < a[child]) child++;
      if (a[i] <= a[child]) break;
      [a[i], a[child]] = [a[child], a[i]];
      i = child;
    }
    return top;
  }
}

const lines = readFileSync(0, "utf8").trim().split("\n").slice(1);
// <solve>
// 두 값을 숫자 하나로 합친다: 급할수록, 먼저 왔을수록 작은 수
const BASE = 1_000_000;
const waiting = new MinHeap();
let lastId = 0;
const out: number[] = [];
for (const line of lines) {
  const [kind, p] = line.split(" ").map(Number);
  if (kind === 1) waiting.push(⟦(1000 - p)⟧ * BASE + ⟦++lastId⟧);
  else out.push(waiting.size === 0 ? 0 : waiting.pop() ⟦%⟧ BASE);
}
console.log(out.join("\n"));
// <end>
