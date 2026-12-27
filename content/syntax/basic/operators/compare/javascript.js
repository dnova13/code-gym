console.log(7 / 2, Math.trunc(7 / 2), 7 % 3, -7 % 3);
console.log(2 ** 3);

console.log(0 == "", 0 === ""); // ==는 타입을 바꿔서 비교한다

const n = 5;
console.log(n % 2 === 0 ? "짝수" : "홀수");

const saved = 0;
console.log(saved || 10); // 0도 없는 값으로 본다: 10
console.log(saved ?? 10); // null과 undefined만: 0
console.log(5 & 3);       // 비트 계산: 1
