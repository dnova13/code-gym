function add(a, b) {
  return a + b;
}

function greet(name, prefix = "안녕") {
  return `${prefix}, ${name}`;
}

const sum = (...nums) => nums.reduce((acc, n) => acc + n, 0);

// 이름으로 넘기고 싶으면 객체 하나로 받는다
function connect({ host, port = 80 }) {
  return `${host}:${port}`;
}

function minMax(nums) {
  return { min: Math.min(...nums), max: Math.max(...nums) };
}

console.log(add(2, 3), sum(1, 2, 3), greet("kim"));
console.log(connect({ host: "local" }));
const { min, max } = minMax([3, 1, 2]);
console.log(min, max);
