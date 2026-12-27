function firstRepeat(a: number[]): number {
  const seen = new Set<number>();
  for (const x of a) {
    if (seen.has(x)) return x; // 집합에서는 O(1)
    seen.add(x);
  }
  return -1;
}

console.log(firstRepeat([3, 8, 5, 8, 3]));
console.log(firstRepeat([1, 2, 3]));
