type User = { readonly name: string; readonly age: number };

const a: User = { name: "kim", age: 20 };
const b: User = { ...a, age: 21 }; // 펼쳐서 하나만 바꾼다
console.log(a, b);
const copy = { ...a };
console.log(copy === a); // 객체는 주소를 비교한다

const same = (x: User, y: User): boolean => x.name === y.name && x.age === y.age;
console.log(same(a, { name: "kim", age: 20 }));

const { name, age: years } = a; // 분해 (이름으로). 다른 이름을 붙일 수도 있다
console.log(name, years);

const point = [3, 4] as const; // 바꿀 수 없는 튜플
const [x, y] = point;
console.log(x + y);
