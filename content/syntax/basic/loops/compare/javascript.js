for (let i = 0; i < 3; i++) console.log(i);

const names = ["kim", "lee"];
for (const name of names) console.log(name);          // 값
for (const [i, name] of names.entries()) console.log(i, name);

const user = { name: "kim", age: 20 };
for (const [key, value] of Object.entries(user)) console.log(key, value);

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
