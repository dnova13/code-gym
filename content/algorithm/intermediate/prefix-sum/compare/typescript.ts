function countSum(a: number[], k: number): number {
  const seen = new Map([[0, 1]]); // 맨 앞의 0도 한 번 나온 것이다
  let [sum, count] = [0, 0];
  for (const x of a) {
    sum += x;
    count += seen.get(sum - k) ?? 0; // sum - 앞의 합 = k
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}

console.log(countSum([1, 2, -1, 1, 2], 3));
