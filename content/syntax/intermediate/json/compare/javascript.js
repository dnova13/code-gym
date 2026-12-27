console.log(JSON.stringify({ name: "김", age: 20, memo: undefined })); // undefined는 빠진다

const data = JSON.parse('{"name":"lee","age":31,"tags":["a","b"]}');
console.log(data.tags[0], data.memo ?? "없음"); // 없는 이름은 undefined

console.log(JSON.stringify({ a: [1, 2] }, null, 2)); // 보기 좋게
console.log(JSON.stringify({ at: new Date(0) })); // 날짜는 문자열이 된다
try {
  JSON.parse("{'name': 1}"); // 작은따옴표는 안 된다
} catch (e) {
  console.log(e.name);
}
