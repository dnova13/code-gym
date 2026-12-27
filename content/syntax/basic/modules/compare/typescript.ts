import { basename, join as joinPath } from "node:path"; // 이름으로, 별명으로
import * as path from "node:path"; // 통째로
import type { Stats } from "node:fs"; // 타입만. 실행할 때는 사라진다

console.log(basename("/tmp/memo.txt"));
console.log(joinPath("a", "b"));
console.log(path.extname("memo.txt"));

const size = (file: Pick<Stats, "size">): string => `${file.size}바이트`;
console.log(size({ size: 10 }));

export const RATE = 0.1; // 다른 파일에서 import { RATE }로 가져간다
