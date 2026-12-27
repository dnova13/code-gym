function primeFactors(n: number): number[] {
  const factors: number[] = [];
  for (let p = 2; p * p <= n; p++) { // √n까지만 본다
    while (n % p === 0) { // 나누어떨어지는 동안 계속 나눈다
      factors.push(p);
      n /= p;
    }
  }
  if (n > 1) factors.push(n); // 남은 수도 소수다
  return factors;
}

const n = 360;
console.log(primeFactors(n).join(" "));
