function mergeSort(a: number[]): number[] {
  if (a.length <= 1) return a;
  const mid = a.length >> 1;
  const [left, right] = [mergeSort(a.slice(0, mid)), mergeSort(a.slice(mid))]; // 나눠서 풀기
  const out: number[] = [];
  let [i, j] = [0, 0];
  while (i < left.length && j < right.length) { // 합치기: 맨 앞끼리 비교해 작은 것부터
    out.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return [...out, ...left.slice(i), ...right.slice(j)];
}

console.log(mergeSort([5, 2, 8, 1, 6]).join(" "));
