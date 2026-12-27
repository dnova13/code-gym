import { StreamLanguage, type LanguageSupport, type Language } from "@codemirror/language";
import { cpp } from "@codemirror/lang-cpp";
import { go } from "@codemirror/lang-go";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { kotlin as kotlinMode } from "@codemirror/legacy-modes/mode/clike";
import type { Level, Menu, ProblemType } from "./api.ts";

export const MENU_NAME: Record<Menu, string> = { syntax: "문법", algorithm: "알고리즘", "ai-data": "AI·데이터" };
export const LEVEL_NAME: Record<Level, string> = { basic: "기초", intermediate: "중급", advanced: "고급" };
export const TYPE_NAME: Record<ProblemType, string> = {
  blank: "빈칸",
  write: "직접 쓰기",
  translate: "바꿔 쓰기",
  fix: "고치기",
  quiz: "객관식",
};
export const LANGS = ["kotlin", "java", "go", "python", "typescript", "javascript", "c", "cpp"];
export const LANG_NAME: Record<string, string> = {
  kotlin: "Kotlin",
  java: "Java",
  go: "Go",
  python: "Python",
  typescript: "TypeScript",
  javascript: "JavaScript",
  c: "C",
  cpp: "C++",
  "python-ai": "Python (AI)",
};

const kotlin = StreamLanguage.define(kotlinMode);
const supports: Record<string, LanguageSupport> = {
  java: java(),
  go: go(),
  python: python(),
  typescript: javascript({ typescript: true }),
  javascript: javascript(),
  c: cpp(),
  cpp: cpp(),
};
supports["python-ai"] = supports.python;

export const languageExtension = (lang: string) => (lang === "kotlin" ? kotlin : (supports[lang] ?? []));
export const languageOf = (lang: string): Language | undefined => (lang === "kotlin" ? kotlin : supports[lang]?.language);
export const indentOf = (lang: string) => (lang === "go" ? "\t" : lang.endsWith("script") ? "  " : "    ");

/** 자유 스크립트의 첫 코드 */
export const TEMPLATE: Record<string, string> = {
  kotlin: 'fun main() {\n    println("안녕, Kotlin")\n}\n',
  java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("안녕, Java");\n    }\n}\n',
  go: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("안녕, Go")\n}\n',
  python: 'print("안녕, Python")\n',
  typescript: 'const name: string = "TypeScript";\nconsole.log(`안녕, ${name}`);\n',
  javascript: 'const name = "JavaScript";\nconsole.log(`안녕, ${name}`);\n',
  c: '#include <stdio.h>\n\nint main(void) {\n    printf("안녕, C\\n");\n    return 0;\n}\n',
  cpp: '#include <iostream>\n\nint main() {\n    std::cout << "안녕, C++\\n";\n}\n',
  "python-ai":
    'import matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({"x": [1, 2, 3], "y": [2, 4, 9]})\ndisplay(df)\n\ndf.plot(x="x", y="y", title="그래프")\nplt.show()\n',
};

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`code-gym:${key}`);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}
export const save = (key: string, value: unknown) => localStorage.setItem(`code-gym:${key}`, JSON.stringify(value));
