## 변수·문자열·흐름

```typescript run
const fixed = 1;                          // 타입은 값에서 알아낸다
let count: number = 0;
for (let i = 1; i <= 3; i++) count += i;

type Grade = "A" | "B" | "C";             // 정해진 값만
function grade(score: number, cut = 90): Grade {
  if (score >= cut) return "A";
  return score >= 70 ? "B" : "C";
}
function label(id: string | number): string {
  return typeof id === "number" ? id.toFixed(1) : id.toUpperCase(); // 확인하면 좁혀진다
}
console.log(count, grade(85), label(3), label("ab"));
console.log(`${"a,b".split(",").join("-")} ${"script".slice(0, 3)}`);
export {};
```

## 배열·객체·클래스

```typescript run
interface User {
  readonly id: number;                    // 바꿀 수 없다
  name: string;
  email?: string;                         // 없어도 된다
}

class Account {
  private balance = 0;
  constructor(public readonly owner: string) {} // 생성자에서 바로 필드가 된다
  deposit(amount: number): void {
    this.balance += amount;
  }
  toString(): string {
    return `${this.owner}: ${this.balance}`;
  }
}

const nums: number[] = [3, 10, 2];
nums.push(1);
console.log(nums.toSorted((a, b) => a - b));
const user: User = { id: 1, name: "kim" };
const { name, ...rest } = user;
console.log(name, rest);
const counts: Record<string, number> = {};
for (const ch of "aba") counts[ch] = (counts[ch] ?? 0) + 1;
const ages = new Map<string, number>([["kim", 20]]);
console.log(counts, ages.get("lee"));     // number | undefined
const account = new Account("민수");
account.deposit(100);
console.log(`${account}`);
export {};
```

## null과 에러

```typescript run
type User = { name: string; address?: { city: string } };
const user: User = { name: "kim" };
console.log(user.address?.city ?? "주소 없음"); // ?.는 건너뛰기, ??는 기본값

function parse(text: string): number {
  const n = Number(text);
  if (Number.isNaN(n)) throw new Error(`숫자가 아님: ${text}`);
  return n;
}
try {
  parse("abc");
} catch (e) {                              // e는 unknown이다
  if (e instanceof Error) console.log(e.message);
}
export {};
```

## 타입 변환과 익명 함수

```typescript run
// 타입 변환: as는 값을 바꾸지 않는다
const n: number = Number("42");          // 실패하면 NaN
const s: string = String(n);
const value: unknown = "hi";
if (typeof value === "string") console.log(value.length); // 타입 좁히기

// 화살표 함수: =>
const add = (a: number, b: number): number => a + b;
const twice = (x: number, f: (n: number) => number) => f(f(x)); // 함수 타입
const items = [1, 2].map((id) => ({ id })); // 객체 반환은 괄호로

console.log(s, add(1, 2), twice(3, (x) => x * 2), items);
export {};
```
