import { readFileSync } from "node:fs";

class Node {
  constructor(value, next) {
    this.value = value;
    this.next = next;
  }
}

function reversed(a) {
  // <solve> return [];
  let head = null;
  for (let i = a.length - 1; i >= 0; i--) head = new Node(a[i], head);

  let prev = ⟦null⟧;
  let node = head;
  while (node) {
    const next = ⟦node.next⟧;
    node.next = ⟦prev⟧;
    prev = ⟦node⟧;
    node = next;
  }

  const out = [];
  for (let at = ⟦prev⟧; at; at = at.next) out.push(at.value);
  return out;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(reversed(a).join(" "));
