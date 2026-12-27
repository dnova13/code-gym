const add = (a: number, b: number): number => a + b;
console.log(add(2, 3));

const nums = [3, 1, 2];
console.log(nums.map((n) => n * 2));
console.log([...nums].sort((a, b) => b - a));

type Rule = (n: number) => boolean;      // 함수 타입
const isBig: Rule = (n) => n >= 2;
console.log(nums.filter(isBig));
export {};
