import { readFileSync } from "node:fs";

function fewestSwitches(n: number, switches: string[]): number {
  // <solve> return -1;
  const light = switches.map((s) => parseInt(s, ⟦2⟧)); // 2진수로 읽는다
  const all = ⟦(1 << n) - 1⟧; // n개가 모두 켜진 모습
  let best = -1;
  for (let pick = 0; pick < ⟦1 << light.length⟧; pick++) { // 누를 스위치를 고르는 모든 방법
    let [on, count] = [0, 0];
    for (let i = 0; i < light.length; i++) {
      if (⟦(pick >> i) & 1⟧) {
        on ⟦^=⟧ light[i]; // 켜진 것은 꺼지고 꺼진 것은 켜진다
        count++;
      }
    }
    if (on === all && (best < 0 || count < best)) best = count;
  }
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const switches = Array.from({ length: m }, () => input[at++]);
console.log(fewestSwitches(n, switches));
