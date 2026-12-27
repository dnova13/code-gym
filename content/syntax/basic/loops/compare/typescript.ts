for (let i = 0; i < 3; i++) console.log(i);

const names: string[] = ["kim", "lee"];
for (const name of names) console.log(name);          // 값
for (const [i, name] of names.entries()) console.log(i, name);

const ages = new Map<string, number>([["kim", 20], ["lee", 30]]);
for (const [name, age] of ages) console.log(name, age);

let n = 10;
while (n > 1) n = Math.floor(n / 2);
console.log(n);

outer: for (let a = 1; a < 10; a++) {
  for (let b = 1; b < 10; b++) {
    if (a * b === 42) {
      console.log(`${a} x ${b}`);
      break outer; // 바깥 반복까지 끝낸다
    }
  }
}
