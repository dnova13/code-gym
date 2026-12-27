import { readFileSync } from "node:fs";

function takeSeats(n: number, ks: number[]): number[] {
  // <solve> return [];
  let size = 1;
  while (size < n) size *= 2;
  const empty: number[] = Array(2 * size).fill(0); // 칸마다 그 아래의 빈자리 수
  for (let i = 0; i < n; i++) empty[size + i] = 1;
  for (let i = size - 1; i >= 1; i--) empty[i] = ⟦empty[2 * i] + empty[2 * i + 1]⟧;
  return ks.map((k) => {
    let at = 1;
    ⟦empty[at]--⟧;
    while (⟦at < size⟧) {
      at *= 2; // 왼쪽 아래로
      if (⟦empty[at] < k⟧) {
        k -= ⟦empty[at]⟧;
        at++; // 오른쪽으로
      }
      empty[at]--;
    }
    return ⟦at - size + 1⟧;
  });
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const q = next();
const ks = Array.from({ length: q }, next);
console.log(takeSeats(n, ks).join("\n"));
