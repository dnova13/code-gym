import { readFileSync } from "node:fs";

function finishTime(time: number[], rules: number[][]): number {
  // <solve> return -1;
  const n = time.length;
  const after: number[][] = Array.from({ length: n + 1 }, () => []);
  const left = new Array<number>(n + 1).fill(0); // 아직 안 끝난 앞일의 수
  const start = new Array<number>(n + 1).fill(0); // 시작할 수 있는 가장 이른 때
  for (const [a, b] of rules) {
    after[a].push(b);
    left[b]++;
  }
  const ready: number[] = [];
  for (let i = 1; i <= n; i++) if (⟦left[i] === 0⟧) ready.push(i);
  let answer = 0;
  for (const now of ready) { // 도는 동안 뒤에 붙은 것도 이어서 본다
    const end = ⟦start[now] + time[now - 1]⟧;
    answer = Math.max(answer, end);
    for (const next of after[now]) {
      start[next] = ⟦Math.max(start[next], end)⟧; // 가장 늦게 끝나는 앞일을 기다린다
      if (⟦--left[next] === 0⟧) ready.push(next);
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
const time = Array.from({ length: n }, next);
const rules = Array.from({ length: m }, () => Array.from({ length: 2 }, next));
console.log(finishTime(time, rules));
