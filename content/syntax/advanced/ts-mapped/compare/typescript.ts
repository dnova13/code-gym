interface User {
  readonly id: number;
  name: string;
  email?: string;
}

type Flags<T> = { [K in keyof T]-?: boolean };           // 값 타입 바꾸기
type Mutable<T> = { -readonly [K in keyof T]: T[K] };    // readonly 떼기
type OnlyStrings<T> = {                                  // 조건에 맞는 속성만 남기기
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

const changed: Flags<User> = { id: false, name: true, email: false };
const draft: Mutable<User> = { id: 1, name: "모카" };
draft.id = 2;
const names: OnlyStrings<{ id: number; name: string }> = { name: "라떼" };

console.log(changed, draft, names);
export {};
