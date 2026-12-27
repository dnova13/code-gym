type ElementOf<T> = T extends readonly (infer E)[] ? E : never;
type Unwrap<T> = T extends Promise<infer V> ? Unwrap<V> : T; // 끝까지 벗긴다
type First<T> = T extends readonly [infer H, ...unknown[]] ? H : never;
type Reverse<T extends unknown[]> = T extends [infer H, ...infer R] ? [...Reverse<R>, H] : [];

async function loadUser() {
  return { name: "kim", tags: ["a", "b"] };
}
type User = Unwrap<ReturnType<typeof loadUser>>; // 함수에서 타입을 꺼낸다
type Tag = ElementOf<User["tags"]>;

const user: User = { name: "lee", tags: [] };
const tag: Tag = "c";
user.tags.push(tag);
console.log(user);

const first: First<[number, string]> = 1;
const reversed: Reverse<[1, "b", true]> = [true, "b", 1];
console.log(first, reversed);

function withLog<F extends (...args: never[]) => unknown>(f: F) {
  return (...args: Parameters<F>): ReturnType<F> => { // 인자와 결과를 그대로 물려준다
    console.log("호출", args.length);
    return f(...args) as ReturnType<F>;
  };
}
console.log(withLog((a: number, b: number) => a * b)(3, 4).toFixed(1));
