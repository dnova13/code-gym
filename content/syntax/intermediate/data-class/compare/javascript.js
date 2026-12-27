const a = Object.freeze({ name: "kim", age: 20 }); // 얼려서 바꾸지 못하게
const b = { ...a, age: 21 }; // 펼쳐서 하나만 바꾼다
console.log(a, b);
console.log({ ...a } === a); // 객체는 주소를 비교한다

const same = (x, y) => x.name === y.name && x.age === y.age;
console.log(same(a, { name: "kim", age: 20 }));

const { name, email = "없음" } = a; // 분해하면서 기본값
console.log(name, email);

const deep = structuredClone({ tags: ["a"] }); // 안쪽까지 복사
deep.tags.push("b");
console.log(deep);
