const i: number = 42;               // 정수와 실수가 같은 타입
const d: number = 0.1 + 0.2;
const big: bigint = 9_007_199_254_740_993n; // 아주 큰 정수
const ok: boolean = i > 0;
const s: string = "안녕";

console.log(i, ok, s, s.length);
console.log(d === 0.3);             // 실수는 오차가 있다: false
console.log(big.toString(), Number.MAX_SAFE_INTEGER);
