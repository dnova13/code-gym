const i = 42;                      // 정수와 실수가 같은 타입
const d = 0.1 + 0.2;
const big = 9_007_199_254_740_993n; // 끝에 n을 붙이면 BigInt
const s = "안녕";

console.log(typeof i, typeof big, typeof s, typeof true);
console.log(d === 0.3);            // 실수는 오차가 있다: false
console.log(typeof null, typeof undefined);
console.log(Number.MAX_SAFE_INTEGER);
