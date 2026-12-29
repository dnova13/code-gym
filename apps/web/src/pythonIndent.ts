/**
 * 어긋난 Python 들여쓰기를 바로잡는다. 정리 도구는 들여쓰기가 틀린 코드를 문법 오류로 보고 거절하기 때문이다.
 * 이유 없이 더 들어간 줄은 위 줄에 맞춘다. 어느 블록인지 알 수 없으면 뜻이 바뀔 수 있으므로 고치지 않고 null을 돌려준다.
 */
export function fixPythonIndent(code: string): string | null {
  const lines = code.split("\n");
  // raws는 그 블록의 줄들이 원래 있던 칸, to는 옮길 칸
  const stack = [{ raws: [0], to: 0 }];
  let quote = ""; // 여러 줄 문자열 안이면 그 따옴표
  let depth = 0; // 열린 괄호 수
  let joined = false; // 앞 줄이 \로 끝났는지
  let opener = -1; // 앞 줄이 :로 끝났으면 그 줄이 원래 있던 칸

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    const text = line.trimStart();
    const starts = !quote && depth === 0 && !joined;
    if (starts && (!text || text.startsWith("#"))) continue;
    if (starts) {
      const raw = widthOf(line.slice(0, line.length - text.length));
      if (opener >= 0) {
        if (raw <= opener) return null;
        stack.push({ raws: [raw], to: stack.at(-1)!.to + 4 });
      } else {
        const exact = stack.findLastIndex((block) => block.raws.includes(raw));
        if (exact >= 0) stack.length = exact + 1;
        else if (raw < stack.at(-1)!.raws[0]!) {
          const outer = stack.findLastIndex((block) => block.raws[0]! < raw);
          const up = raw - stack[outer]!.raws[0]!;
          const down = stack[outer + 1]!.raws[0]! - raw;
          if (up === down) return null;
          stack.length = up < down ? outer + 1 : outer + 2;
        }
        stack.at(-1)!.raws.push(raw);
      }
      lines[i] = " ".repeat(stack.at(-1)!.to) + text;
      opener = raw;
    }

    // 줄 끝이 문자열이나 괄호 안인지, 블록을 여는 줄인지 읽는다
    let last = "";
    for (let at = 0; at < text.length; at++) {
      const c = text[at]!;
      if (quote) {
        if (c === "\\") at++;
        else if (text.startsWith(quote, at)) {
          at += quote.length - 1;
          quote = "";
        }
        continue;
      }
      if (c === "#") break;
      if (c === '"' || c === "'") {
        quote = text.startsWith(c.repeat(3), at) ? c.repeat(3) : c;
        at += quote.length - 1;
      } else if ("([{".includes(c)) depth++;
      else if (")]}".includes(c)) depth = Math.max(0, depth - 1);
      if (c.trim()) last = c;
    }
    joined = !quote && last === "\\";
    if (quote.length === 1) {
      joined = text.endsWith("\\");
      if (!joined) quote = "";
    }
    if (!quote && depth === 0 && !joined && last !== ":") opener = -1;
  }
  return lines.join("\n");
}

const widthOf = (space: string) => [...space].reduce((n, c) => (c === "\t" ? n + 4 - (n % 4) : n + 1), 0);
