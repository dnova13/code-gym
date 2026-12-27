function add(a: number, b: number): number {
  return a + b;
}

function greet(name: string, prefix = "안녕"): string {
  return `${prefix}, ${name}`;
}

const sum = (...nums: number[]): number => nums.reduce((acc, n) => acc + n, 0);

// 이름으로 넘기고 싶으면 객체 하나로 받는다
function connect({ host, port = 80 }: { host: string; port?: number }): string {
  return `${host}:${port}`;
}

function minMax(nums: number[]): { min: number; max: number } {
  return { min: Math.min(...nums), max: Math.max(...nums) };
}

console.log(add(2, 3), sum(1, 2, 3), greet("kim"));
console.log(connect({ host: "local" }));
const { min, max } = minMax([3, 1, 2]);
console.log(min, max);
