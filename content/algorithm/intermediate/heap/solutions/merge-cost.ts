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

function mergeCost(sizes: number[]): number {
  const heap = new MinHeap();
  for (const s of sizes) heap.push(s);
  let cost = 0;
  // <solve> cost = -1;
  while (heap.size > ⟦1⟧) {
    const sum = heap.pop() + heap.pop();
    cost += sum;
    ⟦heap.push(sum)⟧;
  }
  // <end>
  return cost;
}

const [, ...sizes] = readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
console.log(mergeCost(sizes));
