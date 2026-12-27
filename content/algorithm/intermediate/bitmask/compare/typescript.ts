function subsetSum(a: number[], target: number): number {
  let count = 0;
  for (let mask = 0; mask < 1 << a.length; mask++) { // 모든 부분집합
    const sum = a.reduce((s, x, i) => ((mask >> i) & 1 ? s + x : s), 0);
    if (sum === target) count++;
  }
  return count;
}

console.log(subsetSum([3, 1, 4, 2], 5));
