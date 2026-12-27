import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState, Prec } from "@codemirror/state";
import { EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers } from "@codemirror/view";
import { classHighlighter } from "@lezer/highlight";
import { useEffect, useRef, useState } from "react";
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

export function Editor({ lang, value, onChange, onRun, assist, readOnly = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView>(null);
  const handlers = useRef({ onChange, onRun });
  handlers.current = { onChange, onRun };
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

  return <div className="editor" ref={host} />;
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
