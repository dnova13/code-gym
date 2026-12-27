const users = [
  { name: "kim", age: 20 },
  { name: "lee", age: 15 },
  { name: "park", age: 32 },
];

console.log(users.map((u) => u.name));
console.log(users.filter((u) => u.age >= 19).map((u) => u.name));
console.log(users.reduce((sum, u) => sum + u.age, 0));
console.log(users.map((u) => u.age).sort((a, b) => a - b));
console.log(users.some((u) => u.age > 30), users.every((u) => u.age > 30));
console.log(users.find((u) => u.age < 19).name);
console.log(users.map((u) => ({ ...u, adult: u.age >= 19 }))[0]); // 객체를 만들 때는 괄호로 감싼다
console.log(users.map((u, i) => `${i + 1}.${u.name}`).join(" "));
