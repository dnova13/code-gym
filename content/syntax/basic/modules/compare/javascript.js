import { writeFileSync } from "node:fs";
import path, { join as joinPath } from "node:path"; // 기본값과 이름, 별명

writeFileSync(
  "price.mjs",
  `const RATE = 0.1; // export가 없어서 이 파일에서만 보인다
export const withTax = (won) => Math.round(won * (1 + RATE));
export default "가격 모듈";`,
);
const price = await import("./price.mjs"); // 실행 중에 가져오기

console.log(path.extname("memo.txt"), joinPath("a", "b"));
console.log(price.default, price.withTax(1000));
console.log(Object.keys(price));
