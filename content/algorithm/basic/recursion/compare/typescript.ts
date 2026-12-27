function power(base: number, exp: number): number {
  if (exp === 0) return 1; // 멈추는 조건
  const half = power(base, Math.floor(exp / 2)); // 절반으로 줄인다
  return exp % 2 === 0 ? half * half : half * half * base;
}

console.log(power(3, 13));
