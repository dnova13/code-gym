import { readFileSync } from "node:fs";

/** 비용이 가장 작은 것부터 꺼내는 힙. JavaScript에는 힙이 없어서 직접 만든다 */
class MinHeap {
  items: [number, number][] = [];
  push(cost: number, at: number): void {
    let i = this.items.length;
    this.items.push([cost, at]);
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (this.items[up][0] <= this.items[i][0]) break;
      [this.items[up], this.items[i]] = [this.items[i], this.items[up]];
      i = up;
    }
  }
  pop(): [number, number] | undefined {
    const top = this.items[0];
    const last = this.items.pop();
    if (last === undefined || this.items.length === 0) return top;
    this.items[0] = last;
    for (let i = 0; ; ) {
      let small = i;
      for (const child of [2 * i + 1, 2 * i + 2]) {
        if (child < this.items.length && this.items[child][0] < this.items[small][0]) small = child;
      }
      if (small === i) return top;
      [this.items[small], this.items[i]] = [this.items[i], this.items[small]];
      i = small;
    }
  }
}

function smallestOrder(n: number, rules: number[][]): number[] {
  // <solve> return [];
  const waiting: number[][] = Array.from({ length: n }, () => []);
  const left: number[] = Array(n).fill(0);
  for (const [a, b] of rules) {
    waiting[a].push(b);
    ⟦left[b]++⟧;
  }
  const ready = new MinHeap(); // 번호를 비용으로 쓰면 항상 가장 작은 번호가 나온다
  for (let i = 0; i < n; i++) if (left[i] === 0) ready.push(i, i);
  const order: number[] = [];
  for (let item = ready.pop(); item; item = ⟦ready.pop()⟧) {
    const at = item[0];
    order.push(at);
    for (const b of waiting[at]) if (⟦--left[b] === 0⟧) ready.push(b, b);
  }
  return ⟦order.length === n⟧ ? order : [-1];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const rules = Array.from({ length: m }, () => Array.from({ length: 2 }, next));
console.log(smallestOrder(n, rules).join(" "));
