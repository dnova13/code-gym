import { readFileSync } from "node:fs";

class Node {
  value: number;
  next: Node | null;
  constructor(value: number, next: Node | null) {
    this.value = value;
    this.next = next;
  }
}

function reversed(a: number[]): number[] {
  // <solve> return [];
  let head: Node | null = null;
  for (let i = a.length - 1; i >= 0; i--) head = new Node(a[i], head);

  let prev: Node | null = ⟦null⟧;
  let node = head as Node | null;
  while (node) {
    const next: Node | null = ⟦node.next⟧;
    node.next = ⟦prev⟧;
    prev = ⟦node⟧;
    node = next;
  }

  const out: number[] = [];
  for (let at = ⟦prev⟧ as Node | null; at; at = at.next) out.push(at.value);
  return out;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(reversed(a).join(" "));
