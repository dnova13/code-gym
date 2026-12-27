  // 바로 앞 줄만 있으면 된다
  let before: number[] = Array(b.length + 1).fill(0);
  for (const x of a) {
    const now = [0];
    for (let j = 1; j <= b.length; j++) {
      now.push(x === b[j - 1] ? before[j - 1] + 1 : Math.max(before[j], now[j - 1]));
    }
    before = now;
  }
  return before[b.length];
