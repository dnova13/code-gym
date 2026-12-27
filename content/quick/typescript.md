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

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
