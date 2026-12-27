import { closeCompletion } from "@codemirror/autocomplete";
import { Prec, StateEffect, StateField, type EditorState, type Extension } from "@codemirror/state";
import { Decoration, EditorView, ViewPlugin, WidgetType, keymap, type DecorationSet } from "@codemirror/view";
import type { GuideLevel } from "./api.ts";
import { firstWord, suggest, type Suggestion } from "./guide.ts";

const IDLE_MS = 3000;

class Ghost extends WidgetType {
  constructor(
    readonly text: string,
    readonly below = false,
  ) {
    super();
  }
  eq(other: Ghost) {
    return other.text === this.text && other.below === this.below;
  }
  toDOM() {
    const dom = document.createElement(this.below ? "div" : "span");
    dom.className = this.below ? "cm-ghost cm-ghost-below" : "cm-ghost";
    dom.textContent = this.text;
    dom.setAttribute("aria-hidden", "true");
    return dom;
  }
}

interface Shown {
  suggestion: Suggestion;
  decorations: DecorationSet;
}
const idle = StateEffect.define<null>();

function look(state: EditorState, codes: string[], lang: string, level: GuideLevel): Shown | null {
  const { main } = state.selection;
  if (state.readOnly || !main.empty || state.selection.ranges.length > 1) return null;
  const found = suggest(codes, lang, state.doc.toString(), main.head);
  if (!found) return null;
  const suggestion: Suggestion = {
    ...found,
    inline: level === "word" ? firstWord(found.inline) : found.inline,
    tail: level === "word" ? "" : found.tail,
    next: level === "all" ? found.next : [],
  };
  const { inline, tail, next, indent } = suggestion;
  if (!inline && !tail && next.length === 0) return null;

  const line = state.doc.lineAt(main.head);
  const typed = main.head - line.from;
  // 빈 줄의 들여쓰기가 답보다 얕으면 모자란 만큼 띄우고, 깊으면 ⇤로 알린다
  const lead = indent === null || !inline ? "" : indent.length >= typed ? indent.slice(typed) : "⇤ ";
  const widgets = [];
  if (inline) widgets.push(Decoration.widget({ widget: new Ghost(lead + inline), side: 1 }).range(main.head));
  if (tail) widgets.push(Decoration.widget({ widget: new Ghost(tail), side: 2 }).range(line.to));
  if (next.length) widgets.push(Decoration.widget({ widget: new Ghost(next.join("\n"), true), side: 3, block: true }).range(line.to));
  return { suggestion, decorations: Decoration.set(widgets, true) };
}

/** 커서 뒤에 이어질 답을 흐리게 보여주고, Tab을 누르면 한 줄씩 넣는다 */
export function ghostText(codes: string[], lang: string, level: GuideLevel, onShown: () => void): Extension {
  if (level === "off" || codes.length === 0) return [];

  const field = StateField.define<Shown | null>({
    create: (state) => (level === "word" ? null : look(state, codes, lang, level)),
    update(value, tr) {
      if (tr.effects.some((e) => e.is(idle))) return look(tr.state, codes, lang, level);
      if (!tr.docChanged && !tr.selection && tr.startState.readOnly === tr.state.readOnly) return value;
      return level === "word" ? null : look(tr.state, codes, lang, level);
    },
    provide: (f) => EditorView.decorations.from(f, (value) => value?.decorations ?? Decoration.none),
  });

  const watcher = ViewPlugin.define((view) => {
    let timer = 0;
    let told = false;
    const check = () => {
      if (!told && view.state.field(field)) {
        told = true;
        onShown();
      }
    };
    const wait = () => {
      clearTimeout(timer);
      if (level === "word") timer = window.setTimeout(() => view.hasFocus && view.dispatch({ effects: idle.of(null) }), IDLE_MS);
    };
    check();
    return {
      update(update) {
        if (update.docChanged || update.selectionSet || update.focusChanged) wait();
        check();
      },
      destroy: () => clearTimeout(timer),
    };
  });

  const accept = (view: EditorView) => {
    const shown = view.state.field(field);
    if (!shown) return false;
    const { inline, tail, next, indent } = shown.suggestion;
    const { head } = view.state.selection.main;
    const line = view.state.doc.lineAt(head);
    closeCompletion(view);
    if (inline || tail) {
      const text = (indent ?? "") + inline;
      const from = indent === null ? head : line.from;
      view.dispatch({
        changes: [{ from, to: head, insert: text }, { from: line.to, insert: tail }],
        selection: { anchor: tail ? line.to - (head - from) + text.length + tail.length : from + text.length },
        scrollIntoView: true,
        userEvent: "input.guide",
      });
    } else {
      const insert = `\n${next[0]}`;
      view.dispatch({ changes: { from: line.to, insert }, selection: { anchor: line.to + insert.length }, scrollIntoView: true, userEvent: "input.guide" });
    }
    return true;
  };
  return [field, watcher, Prec.high(keymap.of([{ key: "Tab", run: accept }]))];
}
