/**
 * 추천 코드: 준비된 답에서 지금 치는 코드에 이어질 부분을 찾는다.
 * 변수 이름이나 줄 순서가 답과 달라도, 이미 쓴 줄과 모양을 맞춰 보고 따라간다.
 */
export interface Suggestion {
  /** 커서 바로 뒤에 이어질 글자 */
  inline: string;
  /** 커서 뒤에 이미 있는 닫는 괄호 다음에 이어질 글자 */
  tail: string;
  /** 그 아래에 이어질 줄들. 들여쓰기를 포함한다 */
  next: string[];
  /** 빈 줄일 때만, 이 줄에 맞는 들여쓰기 */
  indent: string | null;
}

interface Token {
  text: string;
  kind: "id" | "value" | "op";
  at: number;
}
interface Line {
  indent: string;
  /** 들여쓰기와 주석을 뺀 코드 */
  text: string;
  tokens: Token[];
  /** 괄호나 세미콜론만 있는 줄 */
  bare: boolean;
}

const TOKEN = /"(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?|`(?:\\.|[^`\\])*`?|[\p{L}_$][\p{L}\p{N}_$]*|\d+(?:\.\d+)?\w*|\s+|./gu;
const KEYWORDS = new Set(
  `if else for while do return break continue switch case default when match in is as not and or None True False true false null nil undefined
   def fun func function fn class struct interface enum type typedef import from package using namespace include new delete this self super
   var val let const static final public private protected void int long short char bool boolean byte float double string auto size_t
   unsigned signed int64 int32 float64 rune error any number object lambda yield async await try except catch finally throw throws raise with
   pass global nonlocal make append len cap min max map range print println extends implements override suspend lateinit data sealed go defer
   chan select fallthrough sizeof template typename constexpr operator sys math std fmt os sort strings slices heapq`.split(/\s+/),
);

function parseLine(raw: string, lang: string): Line & { comment: boolean } {
  const indent = /^\s*/.exec(raw)![0];
  const body = raw.slice(indent.length);
  const tokens: Token[] = [];
  let comment = false;
  for (const match of body.matchAll(TOKEN)) {
    const text = match[0];
    if (!text.trim()) continue;
    const at = match.index;
    const before = tokens.at(-1);
    if (lang.startsWith("python") ? text === "#" : text === "/" && before?.text === "/" && before.at === at - 1) {
      if (text === "/") tokens.pop();
      comment = true;
      break;
    }
    tokens.push({ text, at, kind: /^[\p{L}_$]/u.test(text) ? "id" : /^[\d"'`]/.test(text) ? "value" : "op" });
  }
  const last = tokens.at(-1);
  return { indent, text: last ? body.slice(0, last.at + last.text.length) : "", tokens, bare: tokens.every((t) => t.kind === "op"), comment };
}
const parse = (code: string, lang: string): Line[] => code.split("\n").map((line) => parseLine(line, lang)).filter((line) => line.tokens.length > 0);

const same = (a: Line, b: Line) =>
  a.tokens.length === b.tokens.length && (!a.bare || a.indent === b.indent) && a.tokens.every((t, i) => t.text === b.tokens[i]!.text);

/** 답에서 사용자가 다르게 지을 수 있는 이름. 언어의 낱말, 멤버 이름, 남이 만든 함수는 뺀다 */
function ownNames(lines: Line[]): Set<string> {
  const functions = new Set(lines.flatMap((l) => [...l.text.matchAll(/\b(?:def|fun|func|function)\s+([\w$]+)/g)].map((m) => m[1]!)));
  const names = new Set<string>();
  for (const { tokens } of lines) {
    tokens.forEach((t, i) => {
      if (t.kind !== "id" || KEYWORDS.has(t.text) || /^[A-Z]/.test(t.text)) return;
      const [far, near] = [tokens[i - 2]?.text, tokens[i - 1]?.text];
      if ((near === "." && far !== ".") || (near === ">" && far === "-") || (near === ":" && far === ":")) return;
      if (tokens[i + 1]?.text === "(" && !functions.has(t.text)) return;
      names.add(t.text);
    });
  }
  return names;
}

type Pair = [answer: string, mine: string];
/** 이름만 다르고 모양이 같은 줄이면 이름의 짝을 돌려준다 */
function renames(mine: Token[], answer: Token[], names: Set<string>): Pair[] | null {
  const pairs = new Map<string, string>();
  for (const [i, t] of mine.entries()) {
    const a = answer[i]!;
    if (a.kind !== "id" || !names.has(a.text)) {
      if (a.text !== t.text) return null;
      continue;
    }
    if (t.kind !== "id" || KEYWORDS.has(t.text) || (pairs.has(a.text) && pairs.get(a.text) !== t.text)) return null;
    pairs.set(a.text, t.text);
  }
  return new Set(pairs.values()).size === pairs.size ? [...pairs] : null;
}

function rename(line: Line, map: Map<string, string>): Line {
  if (map.size === 0) return line;
  let text = "";
  let end = 0;
  const tokens = line.tokens.map((t, i) => {
    text += line.text.slice(end, t.at);
    end = t.at + t.text.length;
    const member = line.tokens[i - 1]?.text === "." && line.tokens[i - 2]?.text !== ".";
    const next =
      t.kind === "id" && !member
        ? (map.get(t.text) ?? t.text)
        : /^["'`]/.test(t.text) // "$count", "{count}"처럼 글자 속에 넣은 이름
          ? t.text.replace(/(\$\{?|\{)([\w$]+)/g, (all, open: string, name: string) => (map.has(name) ? open + map.get(name) : all))
          : t.text;
    const at = text.length;
    text += next;
    return { ...t, text: next, at };
  });
  return { ...line, text, tokens };
}

/** 두 코드를 앞에서부터 맞춰 본다. 점수가 같으면 답의 앞쪽 줄과 맞춘다 */
function align(mine: Line[], answer: Line[], score: (a: Line, b: Line) => number): { pairs: [number, number][]; total: number } {
  const width = answer.length + 1;
  const table = new Uint32Array((mine.length + 1) * width);
  const weights = new Uint8Array((mine.length + 1) * width);
  for (let i = 1; i <= mine.length; i++) {
    for (let j = 1; j < width; j++) {
      const weight = (weights[i * width + j] = score(mine[i - 1]!, answer[j - 1]!));
      table[i * width + j] = Math.max(
        table[(i - 1) * width + j]!,
        table[i * width + j - 1]!,
        weight && table[(i - 1) * width + j - 1]! + weight,
      );
    }
  }
  const total = table[mine.length * width + width - 1]!;
  const pairs: [number, number][] = [];
  for (let i = mine.length, j = width - 1; i > 0 && j > 0; ) {
    const here = table[i * width + j]!;
    if (table[i * width + j - 1] === here) j--;
    else if (table[(i - 1) * width + j] === here) i--;
    else pairs.unshift([--i, --j]);
  }
  return { pairs, total };
}

/** 이미 쓴 줄을 보고, 답의 이름을 사용자가 지은 이름으로 바꿀 표를 만든다 */
function learnNames(mine: Line[], answer: Line[], names: Set<string>): Map<string, string> {
  const pairsOf = (a: Line, b: Line) => (a.tokens.length === b.tokens.length && !a.bare ? renames(a.tokens, b.tokens, names) : null);
  const { pairs } = align(mine, answer, (a, b) => (same(a, b) ? (a.bare ? 1 : 3) : pairsOf(a, b) ? 2 : 0));
  const votes = new Map<string, { answer: string; mine: string; count: number }>();
  for (const [i, j] of pairs) {
    for (const [from, to] of pairsOf(mine[i]!, answer[j]!) ?? []) {
      const vote = votes.get(`${from} ${to}`) ?? { answer: from, mine: to, count: 0 };
      vote.count++;
      votes.set(`${from} ${to}`, vote);
    }
  }
  const map = new Map<string, string>();
  const taken = new Set<string>();
  for (const vote of [...votes.values()].sort((a, b) => b.count - a.count)) {
    if (map.has(vote.answer) || taken.has(vote.mine)) continue;
    map.set(vote.answer, vote.mine);
    taken.add(vote.mine);
  }
  // 바꾼 이름이 답의 다른 이름과 겹치면 뜻이 섞이므로 바꾸지 않는다
  for (const [from, to] of map) if (from !== to && names.has(to) && (map.get(to) ?? to) === to) map.delete(from);
  return map;
}

/** 줄의 앞부분을 쳤을 때 남은 글자가 시작하는 자리. 맞지 않으면 -1 */
function matchStart(typed: Line, spaced: boolean, line: Line): number {
  const last = typed.tokens.length - 1;
  if (last >= line.tokens.length) return -1;
  for (let i = 0; i <= last; i++) {
    const [mine, answer] = [typed.tokens[i]!.text, line.tokens[i]!.text];
    if (i < last || spaced ? mine !== answer : !answer.startsWith(mine)) return -1;
  }
  return spaced ? (line.tokens[last + 1]?.at ?? line.text.length) : line.tokens[last]!.at + typed.tokens[last]!.text.length;
}

function follow(code: string, lang: string, before: Line[], typedRaw: string, after: Line[]): { found: Suggestion | null; score: number } {
  let answer = parse(code, lang);
  const names = ownNames(answer);
  const known = learnNames(before, answer, names);
  answer = answer.map((line) => rename(line, known));

  const { pairs, total } = align(before, answer, (a, b) => (same(a, b) ? (a.bare ? 1 : 3) : 0));
  const used = new Set(pairs.map(([, j]) => j));
  const matched = new Set(pairs.map(([i]) => i));
  let last = pairs.at(-1)?.[1] ?? -1;
  let score = total;
  // 답과 다른 순서로 쓴 줄
  before.forEach((line, i) => {
    if (matched.has(i) || line.bare) return;
    const j = answer.findIndex((a, k) => !used.has(k) && k <= last + 3 && same(line, a));
    if (j < 0) return;
    used.add(j);
    last = Math.max(last, j);
    score += 2;
  });

  // 다음에 쓸 줄. 바로 앞에서 순서를 바꾸느라 건너뛴 줄이 있으면 그 줄부터다
  let expected = last + 1;
  while (used.has(expected)) expected++;
  const at = answer[last];
  if (at && (answer[last + 1]?.indent.length ?? 0) <= at.indent.length) {
    for (let j = last - 1; j >= last - 3 && answer[j]?.indent === at.indent && !answer[j]!.bare; j--) if (!used.has(j)) expected = j;
  }

  const typed = parseLine(typedRaw, lang);
  let found = -1;
  let start = 0;
  if (typed.tokens.length === 0) {
    const line = answer[expected];
    if (!line || (after[0] && same(after[0], line))) return { found: null, score };
    found = expected;
  } else {
    const end = typed.tokens.at(-1)!;
    const spaced = typed.indent.length + end.at + end.text.length < typedRaw.length;
    const length = typedRaw.length - typed.indent.length;
    const order = [expected, ...answer.keys()].filter((j, i) => j < answer.length && (i === 0 || (j !== expected && !used.has(j) && length >= 2)));
    order.sort((a, b) => Number(a < expected) - Number(b < expected)); // 앞으로 쓸 줄을 먼저 본다
    for (const j of order) {
      start = matchStart(typed, spaced, answer[j]!);
      if (start >= 0) {
        found = j;
        break;
      }
    }
    // 처음 짓는 이름이 답과 다를 때
    if (found < 0) {
      const settled = new Set(known.values());
      const open = new Set([...names].filter((n) => !known.has(n)));
      const whole = spaced ? typed.tokens : typed.tokens.slice(0, -1);
      for (let j = expected; j < Math.min(expected + 3, answer.length) && whole.length > 0 && found < 0; j++) {
        const line = answer[j]!;
        if (used.has(j) || whole.length >= line.tokens.length) continue;
        const fresh = renames(whole, line.tokens, open)?.filter(([a, b]) => a !== b);
        if (!fresh?.length || fresh.some(([, mine]) => settled.has(mine) || names.has(mine))) continue;
        const renamed = answer.map((l) => rename(l, new Map(fresh)));
        start = matchStart(typed, spaced, renamed[j]!);
        if (start < 0) continue;
        answer = renamed;
        found = j;
      }
    }
    if (found < 0) return { found: null, score };
  }

  const next: string[] = [];
  const closing = after.find((line) => line.bare);
  for (let j = found + 1; j < answer.length; j++) {
    const line = answer[j]!;
    if (used.has(j)) continue;
    if (line.bare ? closing && same(line, closing) : after.some((a) => same(a, line))) break; // 아래에 이미 있다
    next.push(line.indent + line.text);
  }
  const line = answer[found]!;
  return { found: { inline: line.text.slice(start), tail: "", next, indent: typed.tokens.length ? null : line.indent }, score };
}

/** 여러 답 가운데 지금까지 쓴 코드와 가장 가까운 답으로 추천한다 */
export function suggest(codes: string[], lang: string, doc: string, pos: number): Suggestion | null {
  const from = doc.lastIndexOf("\n", pos - 1) + 1;
  const newline = doc.indexOf("\n", pos);
  const to = newline < 0 ? doc.length : newline;
  const typed = doc.slice(from, pos);
  const rest = doc.slice(pos, to).trim();
  // 줄 가운데를 고치는 중이면 끼어들지 않는다. 자동으로 닫힌 괄호는 괜찮다
  if (rest && (!typed.trim() || !/^[)\]}"'`;,:\s]+$/.test(rest))) return null;
  if (parseLine(typed, lang).comment) return null;

  const before = parse(doc.slice(0, from), lang);
  const after = parse(doc.slice(to), lang);
  const results = codes.map((code) => follow(code, lang, before, typed, after));
  const best = Math.max(...results.map((r) => r.score));
  const near = results.filter((r) => r.found && r.score >= best - 3).sort((a, b) => b.score - a.score)[0]?.found;
  if (!near) return null;
  if (rest) {
    const at = near.inline.lastIndexOf(rest);
    if (at < 0) return null;
    return { ...near, inline: near.inline.slice(0, at), tail: near.inline.slice(at + rest.length) };
  }
  return near.inline || near.next.length ? near : null;
}

/** 추천의 첫 단어 */
export const firstWord = (text: string) => /^\s*(?:[\p{L}\p{N}_$]+|[^\p{L}\p{N}_$\s]+)/u.exec(text)?.[0] ?? "";
