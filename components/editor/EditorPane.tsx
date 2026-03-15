"use client";

import { useRef, useEffect, useLayoutEffect, useCallback } from "react";
import { Theme } from "@/lib/themes";
import { Tab } from "@/hooks/useEditorTabs";
import { tokenize } from "@/lib/tokenizer";

interface Props {
  theme: Theme;
  tab: Tab;
  fontSize: number;
  onChange: (code: string) => void;
  onSave: () => void;
  onCursor: (pos: { line: number; col: number }) => void;
}

export function EditorPane({ theme, tab, fontSize, onChange, onSave, onCursor }: Props) {
  const taRef    = useRef<HTMLTextAreaElement>(null);
  const preRef   = useRef<HTMLPreElement>(null);
  const lnRef    = useRef<HTMLDivElement>(null);

  // Keep highlight and line-numbers scroll in sync with the textarea
  const syncScroll = useCallback(() => {
    const ta = taRef.current;
    if (!ta) return;
    if (preRef.current) {
      preRef.current.scrollTop  = ta.scrollTop;
      preRef.current.scrollLeft = ta.scrollLeft;
    }
    if (lnRef.current) {
      lnRef.current.scrollTop = ta.scrollTop;
    }
  }, []);

  // Re-sync whenever tab content changes (e.g. language switch)
  useLayoutEffect(() => {
    syncScroll();
  }, [tab.code, syncScroll]);

  const LINE_HEIGHT = Math.round(fontSize * 1.6);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const ta = taRef.current;
    if (!ta) return;

    // Ctrl/Cmd + S → save
    if ((e.ctrlKey || e.metaKey) && e.key === "s") {
      e.preventDefault();
      onSave();
      return;
    }

    // Tab → insert 2 spaces (no auto-close to prevent typing issues)
    if (e.key === "Tab") {
      e.preventDefault();
      const s = ta.selectionStart;
      const end = ta.selectionEnd;
      const next = tab.code.slice(0, s) + "  " + tab.code.slice(end);
      onChange(next);
      // restore cursor after React re-render
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = s + 2;
      });
    }
  };

  const handleCursor = () => {
    const ta = taRef.current;
    if (!ta) return;
    const before = ta.value.slice(0, ta.selectionStart);
    const lines = before.split("\n");
    onCursor({ line: lines.length, col: lines[lines.length - 1].length + 1 });
  };

  const lines = tab.code.split("\n");
  const highlighted = tokenize(tab.code, tab.lang, theme);

  const monoStyle: React.CSSProperties = {
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize,
    lineHeight: `${LINE_HEIGHT}px`,
    tabSize: 2,
  };

  return (
    <div
      className="flex flex-1 overflow-hidden"
      style={{ background: theme.bg }}
    >
      {/* ── Line numbers ── */}
      <div
        ref={lnRef}
        aria-hidden="true"
        style={{
          ...monoStyle,
          overflowY: "hidden",
          overflowX: "hidden",
          flexShrink: 0,
          minWidth: 52,
          padding: "14px 10px 14px 8px",
          textAlign: "right",
          color: theme.lineNum,
          background: theme.panel,
          borderRight: `1px solid ${theme.border}`,
          userSelect: "none",
        }}
      >
        {lines.map((_, i) => (
          <div key={i} style={{ height: LINE_HEIGHT }}>
            {i + 1}
          </div>
        ))}
      </div>

      {/* ── Code area ── */}
      <div className="relative flex-1" style={{ overflow: "hidden" }}>
        {/* Syntax highlight layer (not scrollable itself — textarea controls scroll) */}
        <pre
          ref={preRef}
          aria-hidden="true"
          style={{
            ...monoStyle,
            position: "absolute",
            inset: 0,
            padding: "14px 16px",
            margin: 0,
            overflow: "hidden",        // no scrollbar; synced from textarea
            whiteSpace: "pre",
            wordBreak: "normal",
            color: theme.text,
            background: "transparent",
            pointerEvents: "none",
            zIndex: 1,
          }}
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />

        {/* Editable textarea — sits on top, transparent text, visible caret */}
        <textarea
          ref={taRef}
          className="cs-textarea"
          value={tab.code}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={syncScroll}
          onKeyUp={handleCursor}
          onClick={handleCursor}
          onSelect={handleCursor}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          style={{
            ...monoStyle,
            position: "absolute",
            inset: 0,
            padding: "14px 16px",
            margin: 0,
            width: "100%",
            height: "100%",
            resize: "none",
            border: "none",
            outline: "none",
            background: "transparent",
            color: "transparent",       // text hidden — highlight layer shows it
            caretColor: theme.cursor,   // cursor visible
            overflowY: "auto",
            overflowX: "auto",
            whiteSpace: "pre",
            wordBreak: "normal",
            zIndex: 2,
          }}
          aria-label="Code editor"
        />
      </div>
    </div>
  );
}
