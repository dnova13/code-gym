import { readFileSync } from "node:fs";

function groupsAfter(n: number, bridges: number[][]): number[] {
  // <solve> return [];
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => { // 무리의 대표. 지나간 길을 줄여 둔다
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  const answer = new Array<number>(bridges.length).fill(0);
  let groups = ⟦n⟧; // 다리가 모두 끊긴 마지막 모습에서 시작한다
  for (let i = ⟦bridges.length - 1⟧; i >= 0; i--) {
    answer[i] = ⟦groups⟧; // i번까지 끊긴 모습
    const [a, b] = bridges[i].map(find);
    if (⟦a !== b⟧) { // 시간을 거꾸로 돌리면 끊는 것이 잇는 것이 된다
      parent[a] = ⟦b⟧;
      groups--;
    }
  }
  return answer;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const bridges = Array.from({ length: m }, () => Array.from({ length: 2 }, next));
console.log(groupsAfter(n, bridges).join(" "));
