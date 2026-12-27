function order(n: number, rules: number[][]): number[] {
  const waiting: number[][] = Array.from({ length: n }, () => []); // 그것을 기다리는 일들
  const left: number[] = Array(n).fill(0); // 앞에 남은 일의 수
  for (const [first, next] of rules) {
    waiting[first].push(next);
    left[next]++;
  }
  const order = [...left.keys()].filter((i) => left[i] === 0); // 큐로도 쓴다
  for (const at of order) { // 도는 동안 뒤에 붙은 것도 이어서 돈다
    for (const next of waiting[at]) if (--left[next] === 0) order.push(next);
  }
  return order; // n개보다 적으면 고리가 있다
}

console.log(order(4, [[0, 1], [0, 2], [1, 3], [2, 3]]).join(" "));
