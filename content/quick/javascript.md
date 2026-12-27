## 변수·문자열·흐름

```javascript run
const fixed = 1;                         // 기본으로 쓴다. 다시 넣을 수 없다
let count = 0;                           // 바꿀 때만. var는 쓰지 않는다
for (let i = 1; i <= 3; i++) count += i;
for (const ch of "ab") console.log(ch);  // 값은 of, 키는 in

function greet(name, times = 1) {        // 기본값
  return `안녕 ${name}! `.repeat(times).trim();
}
const grade = count >= 6 ? "A" : "B";
console.log(grade, greet("민수", 2));
console.log(1 === "1", 1 == "1");        // 비교는 항상 ===
console.log("a,b".split(",").join("-"), "script".slice(0, 3), "abc".includes("b"));
```

## 배열·객체·클래스

```javascript run
class Account {
  #balance = 0;                          // #이 붙으면 밖에서 못 본다
  constructor(owner) {
    this.owner = owner;
  }
  deposit(amount) {
    this.#balance += amount;
  }
  get balance() {
    return this.#balance;
  }
}

const nums = [3, 10, 2];
nums.push(1);
console.log(nums.toSorted((a, b) => a - b)); // 비교 함수가 없으면 글자로 비교한다
const [first, ...rest] = nums;           // 구조 분해
const user = { name: "kim", age: 20 };
const older = { ...user, age: 21 };      // 복사하며 바꾸기
console.log(first, rest, older, user.age);
const counts = new Map();
for (const ch of "aba") counts.set(ch, (counts.get(ch) ?? 0) + 1);
console.log(counts);
const account = new Account("민수");
account.deposit(100);
console.log(account.owner, account.balance);
```

## null과 에러

```javascript run
const user = { name: "kim" };
console.log(user.address?.city);         // 없으면 에러 대신 undefined
console.log(0 || 10, 0 ?? 10);           // ??는 null과 undefined만 바꾼다

function parse(text) {
  const n = Number(text);
  if (Number.isNaN(n)) throw new Error(`숫자가 아님: ${text}`); // 문자열 말고 Error를 던진다
  return n;
}
try {
  parse("abc");
} catch (e) {
  console.log(e.message);
} finally {
  console.log("항상 실행");
}
```

## 타입 변환과 익명 함수

```javascript run
// 타입 변환
console.log(Number("42"), Number("abc"), Number("")); // 42 NaN 0
console.log(parseInt("12px", 10), Number.isNaN(NaN));
console.log(["1", "2"].map(Number));                  // map(parseInt)는 안 된다

// 화살표 함수: =>, 중괄호를 쓰면 return 필요
const add = (a, b) => a + b;
const items = [1, 2].map((id) => ({ id }));           // 객체 반환은 괄호로
const sorted = [3, 1, 2].toSorted((a, b) => a - b);   // 비교 함수를 받는다

// 화살표 함수는 바깥의 this를 그대로 쓴다
console.log(add(1, 2), items, sorted);
```
