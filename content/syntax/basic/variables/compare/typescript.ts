const MAX_RETRY = 3; // 다시 대입할 수 없다
let count = 0;       // 다시 대입할 수 있다
count += 1;

const price: number = 9.5; // 타입을 직접 적기
const names: string[] = ["a"];
names.push("b");           // const여도 내용은 바꿀 수 있다

let [a, b] = [1, 2];
[a, b] = [b, a];           // 값 바꾸기

console.log(count, price, names, a, b, MAX_RETRY);
