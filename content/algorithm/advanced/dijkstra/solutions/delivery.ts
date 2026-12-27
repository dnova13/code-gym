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

function deliveryTimes(n: number, roads: number[][]): number[] {
  // <solve> return [];
  const near: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [a, b, time] of roads) {
    near[a].push([b, time]);
    near[b].push(⟦[a, time]⟧);
  }
  const dist: number[] = Array(n).fill(Infinity);
  const heap = new MinHeap();
  dist[0] = 0;
  heap.push(0, 0);
  for (let item = heap.pop(); item; item = heap.⟦pop()⟧) {
    const [time, at] = item;
    if (⟦time > dist[at]⟧) continue; // 낡은 것은 버린다
    for (const [to, more] of near[at]) {
      if (⟦time + more < dist[to]⟧) {
        dist[to] = time + more;
        heap.push(⟦dist[to], to⟧);
      }
    }
  }
  return dist.map((d) => (d === Infinity ? -1 : d));
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const roads = Array.from({ length: m }, () => Array.from({ length: 3 }, next));
console.log(deliveryTimes(n, roads).join(" "));
