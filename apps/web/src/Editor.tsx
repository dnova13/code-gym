import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState, Prec } from "@codemirror/state";
import { EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers } from "@codemirror/view";
import { classHighlighter } from "@lezer/highlight";
import { useEffect, useRef, useState } from "react";
import { ApiError, get, message, post, type GuideLevel } from "./api.ts";
import { completionSource } from "./completions.ts";
import { ghostText } from "./ghost.ts";
import { useGuideLevel } from "./guideLevel.tsx";
import { indentOf, languageExtension, load, save } from "./lang.ts";
import { fixPythonIndent } from "./pythonIndent.ts";

export interface Guide {
  codes: string[];
  level: GuideLevel;
  /** 추천이 처음 나타났을 때 */
  onShown?: () => void;
}

interface Props {
  lang: string;
  value: string;
  onChange: (value: string) => void;
  onRun?: () => void;
  /** 추천 코드에 쓸 답과 보여줄 정도 */
  guide?: Guide;
  readOnly?: boolean;
}

const NO_CODES: string[] = [];

const formatCode = async (lang: string, code: string) => (await post<{ code: string }>("/format", { lang, code })).code;

/** 코드를 정리한다. 들여쓰기가 틀려서 거절된 Python 코드는 들여쓰기를 고쳐 한 번 더 해 본다 */
async function tidyCode(lang: string, code: string): Promise<{ code: string; indented: boolean }> {
  try {
    return { code: await formatCode(lang, code), indented: false };
  } catch (e) {
    if (!(e instanceof ApiError && e.status === 422 && lang.startsWith("python"))) throw e;
    const fixed = fixPythonIndent(code);
    if (fixed === null) throw new Error("들여쓰기가 어느 블록에 속하는지 알 수 없습니다. 직접 맞춘 뒤 다시 눌러 주세요");
    if (fixed === code) throw e;
    // 다른 문법 오류도 있으면 원래 코드의 오류를 보여준다
    return { code: await formatCode(lang, fixed).catch(() => { throw e; }), indented: true };
  }
}

/** 공백을 뺀 글자 수가 같은 자리를 찾는다. 정리한 뒤에도 커서를 같은 글자 옆에 두기 위해 쓴다 */
function sameSpot(before: string, position: number, after: string): number {
  let left = before.slice(0, position).replace(/\s/g, "").length;
  let i = 0;
  while (left > 0 && i < after.length) if (/\S/.test(after[i++]!)) left--;
  return i;
}

export function Editor({ lang, value, onChange, onRun, guide, readOnly = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView>(null);
  const onShown = guide?.onShown;
  const handlers = useRef({ onChange, onRun, onShown });
  handlers.current = { onChange, onRun, onShown };
  const [format, setFormat] = useState<{ busy?: boolean; error?: string; code?: string; indented?: boolean }>({});
  const formatting = useRef(false);
  const tidy = async () => {
    const editor = view.current;
    if (!editor || readOnly || formatting.current) return;
    const before = editor.state.doc.toString();
    if (!before.trim()) return;
    formatting.current = true;
    setFormat({ busy: true });
    try {
      const { code: after, indented } = await tidyCode(lang, before);
      // 기다리는 동안 고쳤거나 언어를 바꿨으면 덮어쓰지 않는다
      if (view.current !== editor || editor.state.doc.toString() !== before) return setFormat({});
      if (after !== before) {
        editor.dispatch({
          changes: { from: 0, to: before.length, insert: after },
          selection: { anchor: sameSpot(before, editor.state.selection.main.head, after) },
          scrollIntoView: true,
        });
      }
      setFormat({ code: after, indented });
    } catch (e) {
      setFormat({ error: message(e), code: before });
    } finally {
      formatting.current = false;
    }
  };
  const tidyRef = useRef(tidy);
  tidyRef.current = tidy;
  useEffect(() => {
    // 한글 입력 상태에서도 되도록 글자가 아니라 키 위치로 확인한다
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "KeyS" || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (!e.repeat) void tidyRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // 정리한 뒤에 코드를 고치면 안내를 지운다
  const fresh = format.code === value;
  const [parts] = useState(() => ({ guide: new Compartment(), readOnly: new Compartment() }));

  const codes = guide?.codes ?? NO_CODES;
  const level = guide?.level ?? "off";
  const guideExtension = () => ghostText(codes, lang, level, () => handlers.current.onShown?.());

  useEffect(() => {
    const editor = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: value,
        extensions: [
          Prec.highest(
            keymap.of([{ key: "Mod-Enter", run: () => (handlers.current.onRun?.(), true) }]),
          ),
          lineNumbers(),
          highlightActiveLine(),
          highlightActiveLineGutter(),
          history(),
          drawSelection(),
          indentOnInput(),
          bracketMatching(),
          closeBrackets(),
          syntaxHighlighting(classHighlighter),
          indentUnit.of(indentOf(lang)),
          EditorState.tabSize.of(4),
          languageExtension(lang),
          // 추천 코드는 커서 아래에 보이므로 자동 완성 목록은 위에 띄운다
          autocompletion({ override: [completionSource(lang)], icons: false, aboveCursor: true }),
          parts.guide.of(guideExtension()),
          parts.readOnly.of(EditorState.readOnly.of(readOnly)),
          keymap.of([...closeBracketsKeymap, ...completionKeymap, ...historyKeymap, indentWithTab, ...defaultKeymap]),
          EditorView.contentAttributes.of({ "aria-label": "코드 편집기", autocapitalize: "off", spellcheck: "false" }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) handlers.current.onChange(update.state.doc.toString());
          }),
        ],
      }),
    });
    view.current = editor;
    return () => editor.destroy();
    // 언어가 바뀌면 편집기를 새로 만든다. 나머지는 아래에서 바꿔 끼운다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    const editor = view.current;
    if (editor && editor.state.doc.toString() !== value) {
      editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: value } });
    }
  }, [value]);
  useEffect(() => {
    view.current?.dispatch({ effects: parts.guide.reconfigure(guideExtension()) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, codes, level, parts]);
  useEffect(() => {
    view.current?.dispatch({ effects: parts.readOnly.reconfigure(EditorState.readOnly.of(readOnly)) });
  }, [readOnly, parts]);

  return (
    <>
      <div className="editor" ref={host} />
      {!readOnly && (
        <div className="editor-foot">
          <button className="small" onClick={tidy} disabled={format.busy} title="Ctrl 또는 ⌘ + S">{format.busy ? "정리 중…" : "코드 정리"}</button>
          <span className={fresh && format.error ? "error" : "muted"} role="status">{!fresh ? "Ctrl + S" : (format.error ?? (format.indented ? "들여쓰기까지 고쳐 정리했습니다" : "정리했습니다"))}</span>
        </div>
      )}
    </>
  );
}

/** 이 문제의 답을 받아 추천 코드로 쓴다 */
export function useGuide(problemId: string, lang: string, enabled: boolean) {
  const [level, setLevel] = useGuideLevel(lang);
  const wanted = enabled && level !== "off";
  const key = `${problemId}|${lang}`;
  const [loaded, setLoaded] = useState({ key: "", codes: NO_CODES });
  useEffect(() => {
    if (!wanted || loaded.key === key) return;
    let live = true;
    get<{ codes: string[] }>(`/guide?${new URLSearchParams({ problem: problemId, lang })}`).then(
      ({ codes }) => live && setLoaded({ key, codes }),
      () => {}, // 추천이 없어도 문제는 풀 수 있다
    );
    return () => {
      live = false;
    };
  }, [wanted, key, loaded.key, problemId, lang]);
  return { guide: { codes: wanted && loaded.key === key ? loaded.codes : NO_CODES, level }, setLevel };
}
