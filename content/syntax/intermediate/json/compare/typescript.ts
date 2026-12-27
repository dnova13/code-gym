type User = { name: string; age: number; memo?: string };

const text: string = JSON.stringify({ name: "김", age: 20, memo: undefined }); // undefined는 빠진다
console.log(text);

// parse의 결과는 무엇이든 될 수 있으니 unknown으로 받고 확인한다
const isUser = (x: unknown): x is User =>
  typeof x === "object" && x !== null && "name" in x && typeof x.name === "string" && "age" in x && typeof x.age === "number";

const data: unknown = JSON.parse('{"name":"lee","age":31}');
if (isUser(data)) console.log(data.name.toUpperCase(), data.age + 1);

console.log(JSON.stringify({ a: [1, 2] }, null, 2)); // 보기 좋게
try {
  JSON.parse("{'name': 1}"); // 작은따옴표는 안 된다
} catch (e) {
  console.log(e instanceof SyntaxError);
}
