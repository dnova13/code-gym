import { readFileSync } from "node:fs";

function smallestTeam(s: number, people: number[]): number {
  // <solve> return -1;
  const all = ⟦(1 << s) - 1⟧;
  let best = -1;
  for (let team = 0; team < ⟦1 << people.length⟧; team++) {
    let [skills, size] = [0, 0];
    for (let i = 0; i < people.length; i++) {
      if (⟦(team >> i) & 1⟧) {
        skills ⟦|=⟧ people[i];
        size++;
      }
    }
    if (skills === all && (best === -1 || ⟦size < best⟧)) best = size;
  }
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const s = next();
const people = Array.from({ length: n }, next);
console.log(smallestTeam(s, people));
