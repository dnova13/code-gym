const NAMES: Record<string, string> = {
  kotlin: "Kotlin", java: "Java", go: "Go", python: "Python", typescript: "TypeScript", javascript: "JavaScript", c: "C", cpp: "C++",
};
const NAME = /(?<![A-Za-z0-9_])(?:Kotlin|JavaScript|Java|Go|Python|TypeScript|C\+\+|C)(?![A-Za-z0-9_+#])/g;

/** 글에 나온 언어 이름. 코드 표시(`...`) 안은 세지 않는다 */
const mentioned = (text: string): string[] => text.replace(/`[^`]*`/g, "").match(NAME) ?? [];
const othersOnly = (text: string, name: string) => {
  const found = mentioned(text);
  return found.length > 0 && !found.includes(name);
};

/** 설명에서 고른 언어와 상관없는 표의 줄과 목록을 뺀다. 언어 이름이 없는 줄은 모두 남긴다 */
export function focusGuide(markdown: string, lang: string): string {
  const name = NAMES[lang];
  if (!name) return markdown;
  let fenced = false;
  const kept = markdown.split("\n").filter((line) => {
    if (line.startsWith("```")) fenced = !fenced;
    if (fenced) return true;
    if (line.startsWith("|")) return !othersOnly(line.split("|")[1] ?? "", name);
    const lead = /^- \*\*(.+?)\*\*/.exec(line);
    return !lead || !othersOnly(lead[1]!, name);
  });
  // 남은 내용이 없는 소제목은 지운다
  return kept.join("\n").replace(/^## .*\n+(?=## |$(?![\s\S]))/gm, "");
}
