const n: number = Number("42");   // 문자열 → 숫자
const bad: number = Number("abc"); // 실패하면 NaN
const s: string = String(n);      // 숫자 → 문자열
const cut: number = Math.trunc(3.9);

const value: unknown = "hello";
if (typeof value === "string") {  // 검사하면 string으로 좁혀진다
  console.log(value.length);
}

console.log(n, Number.isNaN(bad), s, cut);
export {};
