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

function cheapestWalk(h: number, w: number, g: number[][]): number {
  // <solve> return -1;
  const dist: number[] = Array(h * w).fill(Infinity);
  const heap = new MinHeap();
  dist[0] = ⟦g[0][0]⟧;
  heap.push(dist[0], 0);
  for (let item = heap.pop(); item; item = heap.pop()) {
    const [cost, at] = item;
    if (⟦cost > dist[at]⟧) continue;
    const [y, x] = [Math.floor(at / w), at % w];
    for (const [ny, nx] of [[y, x + 1], [y + 1, x], [y, x - 1], [y - 1, x]]) {
      if (ny < 0 || ny >= h || nx < 0 || nx >= w) continue;
      const to = ⟦ny * w + nx⟧;
      const next = ⟦cost + g[ny][nx]⟧;
      if (next < dist[to]) {
        dist[to] = next;
        heap.push(⟦next, to⟧);
      }
    }
  }
  return dist[h * w - 1];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const h = next();
const w = next();
const g = Array.from({ length: h }, () => Array.from({ length: w }, next));
console.log(cheapestWalk(h, w, g));
