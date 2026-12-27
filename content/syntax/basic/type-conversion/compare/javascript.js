const n = Number("42");         // 문자열 → 숫자
const bad = Number("abc");      // 실패하면 NaN
const px = parseInt("12px", 10); // 앞부분 숫자만 읽는다
const s = String(n);            // 숫자 → 문자열

const value = "hello";
if (typeof value === "string") {
  console.log(value.length);
}

console.log(n, Number.isNaN(bad), px, s);
