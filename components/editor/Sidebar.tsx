"use client";
import { useRef, useState } from "react";
import { FileCode, ChevronRight, ChevronLeft, Palette } from "lucide-react";
import { Theme, THEMES, ThemeKey } from "@/lib/themes";
import { Tab } from "@/hooks/useEditorTabs";

interface Props {
  theme: Theme;
  themeKey: ThemeKey;
  setTheme: (k: ThemeKey) => void;
  tabs: Tab[];
  activeTabId: number;
  onSelect: (id: number) => void;
  onRename: (id: number, name: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

function FileItem({
  tab, active, theme, onSelect, onRename,
}: {
  tab: Tab; active: boolean; theme: Theme;
  onSelect: () => void; onRename: (n: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(tab.name);
  const inputRef = useRef<HTMLInputElement>(null);

  const startEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDraft(tab.name);
    setEditing(true);
    setTimeout(() => inputRef.current?.select(), 0);
  };

  const commit = () => {
    const t = draft.trim();
    if (t && t !== tab.name) onRename(t);
    setEditing(false);
  };

  const cancel = () => { setDraft(tab.name); setEditing(false); };

  return (
    <div
      onClick={onSelect}
      style={{
        width: "100%", display: "flex", alignItems: "center", gap: 6,
        padding: "5px 12px", cursor: "pointer",
        background: active ? theme.accentBg : "transparent",
        color: active ? theme.accent : theme.muted,
        fontSize: 12,
      }}
    >
      <FileCode size={12} style={{ flexShrink: 0 }} />

      {editing ? (
        <input
          ref={inputRef}
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Enter") commit();
            if (e.key === "Escape") cancel();
          }}
          onClick={(e) => e.stopPropagation()}
          style={{
            flex: 1, background: theme.accentBg,
            border: `1px solid ${theme.accent}`,
            borderRadius: 3, color: theme.text,
            fontFamily: "inherit", fontSize: 12,
            outline: "none", padding: "1px 4px",
            caretColor: theme.accent,
          }}
        />
      ) : (
        <span
          onDoubleClick={startEdit}
          title="Double-click to rename"
          style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}
        >
          {tab.name}
        </span>
      )}

      {!tab.saved && !editing && (
        <span style={{ color: theme.accent, fontSize: 14, lineHeight: 1, flexShrink: 0 }}>●</span>
      )}
    </div>
  );
}

export function Sidebar({ theme, themeKey, setTheme, tabs, activeTabId, onSelect, onRename, isOpen, onToggle }: Props) {
  const strip = (
    <div
      style={{
        width: 36, flexShrink: 0, display: "flex", flexDirection: "column",
        alignItems: "center", gap: 2, paddingTop: 8,
        background: theme.sidebar, borderRight: `1px solid ${theme.border}`,
      }}
    >
      <button
        onClick={onToggle}
        title={isOpen ? "Close sidebar" : "Open sidebar"}
        style={{
          width: 28, height: 28, borderRadius: 5, border: "none",
          background: "transparent", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: theme.accent,
        }}
      >
        {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      <div style={{ width: 20, borderTop: `1px solid ${theme.border}`, margin: "4px 0" }} />

      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          title={t.name}
          style={{
            width: 28, height: 28, borderRadius: 5, border: "none",
            background: t.id === activeTabId ? theme.accentBg : "transparent",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            color: t.id === activeTabId ? theme.accent : theme.muted,
            position: "relative",
          }}
        >
          <FileCode size={13} />
          {!t.saved && (
            <span style={{
              position: "absolute", top: 4, right: 4,
              width: 5, height: 5, borderRadius: "50%", background: theme.accent,
            }} />
          )}
        </button>
      ))}

      <div style={{ width: 20, borderTop: `1px solid ${theme.border}`, margin: "4px 0" }} />

      <button
        onClick={onToggle}
        title="Themes"
        style={{
          width: 28, height: 28, borderRadius: 5, border: "none",
          background: "transparent", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: theme.muted,
        }}
      >
        <Palette size={13} />
      </button>
    </div>
  );

  const panel = isOpen ? (
    <div
      style={{
        width: 180, flexShrink: 0, height: "100%",
        overflowY: "auto", overflowX: "hidden", paddingTop: 10,
        background: theme.sidebar, borderRight: `1px solid ${theme.border}`,
      }}
    >
      <div style={{ padding: "2px 12px 6px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: theme.muted, textTransform: "uppercase" }}>
        Explorer
      </div>

      {tabs.map((t) => (
        <FileItem
          key={t.id}
          tab={t}
          active={t.id === activeTabId}
          theme={theme}
          onSelect={() => onSelect(t.id)}
          onRename={(name) => onRename(t.id, name)}
        />
      ))}

      <div style={{ margin: "8px 12px", borderTop: `1px solid ${theme.border}` }} />

      <div style={{ padding: "2px 12px 6px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: theme.muted, textTransform: "uppercase" }}>
        Theme
      </div>

      {(Object.keys(THEMES) as ThemeKey[]).map((k) => (
        <button
          key={k}
          onClick={() => setTheme(k)}
          style={{
            width: "100%", display: "flex", alignItems: "center", gap: 6,
            padding: "5px 12px", border: "none", cursor: "pointer", fontFamily: "inherit",
            background: themeKey === k ? theme.accentBg : "transparent",
            color: themeKey === k ? theme.accent : theme.muted,
            fontSize: 12, textAlign: "left",
          }}
        >
          <span style={{ fontSize: 11 }}>{THEMES[k].icon}</span>
          <span>{THEMES[k].name}</span>
        </button>
      ))}
    </div>
  ) : null;

  return (
    <div style={{ display: "flex", height: "100%", flexShrink: 0 }}>
      {strip}
      {panel}
    </div>
  );
}
