  // 소인수분해: 지수마다 (지수 + 1)을 곱한다
  let count = 1;
  for (let p = 2; p * p <= x; p++) {
    let power = 0;
    while (x % p === 0) {
      x /= p;
      power++;
    }
    count *= power + 1;
  }
  return x > 1 ? count * 2 : count;
