import { readFileSync } from "node:fs";

function unfold(s: string): string {
  // <solve> return "";
  let at = 0; // 모든 호출이 함께 쓰는 위치
  function read(): string {
    let out = "";
    let count = 0;
    while (at < s.length && s[at] !== ⟦"]"⟧) {
      const c = s[at++];
      if (c >= "0" && c <= "9") count = ⟦count * 10⟧ + Number(c);
      else if (c === "[") {
        out += ⟦read()⟧.repeat(count);
        at++; // 닫는 괄호를 건너뛴다
        count = ⟦0⟧;
      } else out += c;
    }
    return out;
  }
  return read();
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const s = input[at++];
console.log(unfold(s));
