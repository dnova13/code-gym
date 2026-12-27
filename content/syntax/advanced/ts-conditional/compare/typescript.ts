type IsString<T> = T extends string ? "글" : "아님";
type Without<T, U> = T extends U ? never : T; // Exclude와 같다
type Whole<T> = [T] extends [string] ? "글" : "아님"; // 나누지 않는다

const a: IsString<"kim"> = "글";
const b: IsString<string | number>[] = ["글", "아님"]; // 하나씩 계산해서 둘 다 된다
const c: Whole<string | number> = "아님";
const d: Without<"a" | "b" | "c", "b"> = "c";
console.log(a, b, c, d);

type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; size: number };
type Of<K extends Shape["kind"]> = Shape extends infer S ? (S extends { kind: K } ? S : never) : never;

const area: { [K in Shape["kind"]]: (s: Of<K>) => number } = {
  circle: (s) => 3 * s.r ** 2, // s가 circle인 것을 안다
  square: (s) => s.size ** 2,
};
console.log(area.circle({ kind: "circle", r: 2 }), area.square({ kind: "square", size: 3 }));

type Result<Many extends boolean> = Many extends true ? string[] : string;
declare const marker: Result<true>; // 타입만 확인한다
type Check = typeof marker extends string[] ? "배열" : "하나";
const check: Check = "배열";
console.log(check);
