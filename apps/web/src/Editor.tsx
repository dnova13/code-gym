import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState, Prec } from "@codemirror/state";
import { EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers } from "@codemirror/view";
import { classHighlighter } from "@lezer/highlight";
import { useEffect, useRef, useState } from "react";
import { message, post } from "./api.ts";
import { completionSource, type Assist } from "./completions.ts";
import { indentOf, languageExtension, load, save } from "./lang.ts";

interface Props {
  lang: string;
  value: string;
  onChange: (value: string) => void;
  onRun?: () => void;
  assist: Assist;
  readOnly?: boolean;
}

const assistExtension = (lang: string, assist: Assist) =>
  assist === "off" ? [] : autocompletion({ override: [completionSource(lang, assist)], icons: false });

/** 공백을 뺀 글자 수가 같은 자리를 찾는다. 정리한 뒤에도 커서를 같은 글자 옆에 두기 위해 쓴다 */
function sameSpot(before: string, position: number, after: string): number {
  let left = before.slice(0, position).replace(/\s/g, "").length;
  let i = 0;
  while (left > 0 && i < after.length) if (/\S/.test(after[i++]!)) left--;
  return i;
}

export function Editor({ lang, value, onChange, onRun, assist, readOnly = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView>(null);
  const handlers = useRef({ onChange, onRun });
  handlers.current = { onChange, onRun };
  const [format, setFormat] = useState<{ busy?: boolean; error?: string; code?: string }>({});
  const formatting = useRef(false);
  const tidy = async () => {
    const editor = view.current;
    if (!editor || readOnly || formatting.current) return;
    const before = editor.state.doc.toString();
    if (!before.trim()) return;
    formatting.current = true;
    setFormat({ busy: true });
    try {
      const { code: after } = await post<{ code: string }>("/format", { lang, code: before });
      // 기다리는 동안 고쳤거나 언어를 바꿨으면 덮어쓰지 않는다
      if (view.current !== editor || editor.state.doc.toString() !== before) return setFormat({});
      if (after !== before) {
        editor.dispatch({
          changes: { from: 0, to: before.length, insert: after },
          selection: { anchor: sameSpot(before, editor.state.selection.main.head, after) },
          scrollIntoView: true,
        });
      }
      setFormat({ code: after });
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
  const [parts] = useState(() => ({ assist: new Compartment(), readOnly: new Compartment() }));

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
          parts.assist.of(assistExtension(lang, assist)),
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
    view.current?.dispatch({ effects: parts.assist.reconfigure(assistExtension(lang, assist)) });
  }, [lang, assist, parts]);
  useEffect(() => {
    view.current?.dispatch({ effects: parts.readOnly.reconfigure(EditorState.readOnly.of(readOnly)) });
  }, [readOnly, parts]);

  return (
    <>
      <div className="editor" ref={host} />
      {!readOnly && (
        <div className="editor-foot">
          <button className="small" onClick={tidy} disabled={format.busy} title="Ctrl 또는 ⌘ + S">{format.busy ? "정리 중…" : "코드 정리"}</button>
          <span className={fresh && format.error ? "error" : "muted"} role="status">{!fresh ? "Ctrl + S" : (format.error ?? "정리했습니다")}</span>
        </div>
      )}
    </>
  );
}

/** 자동완성 단계는 언어마다 따로 기억한다 */
export function useAssist(lang: string): [Assist, (next: Assist) => void] {
  const [, refresh] = useState(0);
  const assist = load<Assist>(`assist:${lang}`, "full");
  return [
    assist,
    (next) => {
      save(`assist:${lang}`, next);
      refresh((n) => n + 1);
    },
  ];
}

export function AssistPicker({ value, onChange }: { value: Assist; onChange: (next: Assist) => void }) {
  return (
    <label className="inline-field">
      자동완성
      <select value={value} onChange={(e) => onChange(e.target.value as Assist)}>
        <option value="full">전체</option>
        <option value="some">조금</option>
        <option value="off">끔</option>
      </select>
    </label>
  );
}
