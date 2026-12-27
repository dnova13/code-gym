import { readFileSync } from "node:fs";

/** 가장 작은 값이 items[0]에 오는 힙 */
class MinHeap {
  items: number[] = [];

  push(value: number): void {
    const a = this.items;
    // <solve>
    let i = a.push(value) - 1;
    while (i > 0) {
      const parent = ⟦(i - 1) >> 1⟧;
      if (⟦a[parent] <= a[i]⟧) break;
      [a[parent], a[i]] = [a[i], a[parent]];
      i = parent;
    }
    // <end>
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

function topK(nums: number[], k: number): number[] {
  const heap = new MinHeap();
  for (const n of nums) {
    heap.push(n);
    if (heap.items.length > ⟦k⟧) heap.pop();
  }
  return heap.items.sort((a, b) => b - a);
}

const [, k, ...nums] = readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
console.log(topK(nums, k).join(" "));
