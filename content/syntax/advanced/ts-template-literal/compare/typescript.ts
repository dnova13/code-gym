type Path = `/${string}`;
type Pixel = `${number}px`;
type Class = `${"red" | "blue"}-${"sm" | "lg"}`; // 네 가지 조합

const path: Path = "/users";
const width: Pixel = "12px";
const cls: Class = "blue-lg";
console.log(path, width, cls);

type Handlers<T> = { // name → onNameChange
  [K in keyof T as `on${Capitalize<string & K>}Change`]: (value: T[K]) => void;
};
const handlers: Handlers<{ name: string; age: number }> = {
  onNameChange: (v) => console.log("이름", v.length),
  onAgeChange: (v) => console.log("나이", v.toFixed(0)),
};
handlers.onNameChange("kim");
handlers.onAgeChange(20);

type Params<P extends string> = // 주소에서 :이름들을 꺼낸다
  P extends `${string}:${infer Name}/${infer Rest}` ? Name | Params<`/${Rest}`>
  : P extends `${string}:${infer Name}` ? Name
  : never;

function build<P extends string>(path: P, params: Record<Params<P>, string>): string {
  return Object.entries<string>(params).reduce<string>((p, [k, v]) => p.replace(`:${k}`, v), path);
}
console.log(build("/users/:userId/posts/:postId", { userId: "7", postId: "42" }));
