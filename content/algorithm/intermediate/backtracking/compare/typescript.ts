function combinations(n: number, k: number): string[] {
  const out: string[] = [];
  const picked: number[] = [];
  function pick(start: number): void {
    if (picked.length === k) {
      out.push(picked.join(""));
      return;
    }
    for (let x = start; x <= n; x++) {
      picked.push(x); // 넣기
      pick(x + 1); // 뒤에 있는 것만 후보로
      picked.pop(); // 되돌리기
    }
  }
  pick(1);
  return out;
}

console.log(combinations(4, 2).join(" "));
