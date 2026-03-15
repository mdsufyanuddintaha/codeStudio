"use client";
import { useRef, useState } from "react";
import { X, Plus } from "lucide-react";
import { Theme } from "@/lib/themes";
import { Tab } from "@/hooks/useEditorTabs";

interface Props {
  theme: Theme;
  tabs: Tab[];
  activeTabId: number;
  onSelect: (id: number) => void;
  onClose: (id: number) => void;
  onAdd: () => void;
  onRename: (id: number, name: string) => void;
}

interface TabItemProps {
  tab: Tab;
  active: boolean;
  theme: Theme;
  onSelect: () => void;
  onClose: () => void;
  onRename: (name: string) => void;
}

function TabItem({ tab, active, theme, onSelect, onClose, onRename }: TabItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(tab.name);
  const inputRef = useRef<HTMLInputElement>(null);

  const startEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDraft(tab.name);
    setEditing(true);
    // focus after render
    setTimeout(() => {
      inputRef.current?.select();
    }, 0);
  };

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== tab.name) onRename(trimmed);
    setEditing(false);
  };

  const cancel = () => {
    setDraft(tab.name);
    setEditing(false);
  };

  return (
    <div
      onClick={onSelect}
      style={{
        display: "flex", alignItems: "center", gap: 5,
        padding: "0 10px 0 12px", height: 36, cursor: "pointer",
        flexShrink: 0, whiteSpace: "nowrap", userSelect: "none",
        background: active ? theme.tabActive : theme.tab,
        color: active ? theme.tabActiveText : theme.tabText,
        borderRight: `1px solid ${theme.border}`,
        borderTop: `2px solid ${active ? theme.accent : "transparent"}`,
        fontSize: 12,
        minWidth: 80,
      }}
    >
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Enter") commit();
            if (e.key === "Escape") cancel();
          }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: "transparent",
            border: "none",
            borderBottom: `1px solid ${theme.accent}`,
            color: active ? theme.tabActiveText : theme.tabText,
            fontFamily: "inherit",
            fontSize: 12,
            outline: "none",
            width: Math.max(60, draft.length * 7.5),
            padding: "1px 0",
            caretColor: theme.accent,
          }}
        />
      ) : (
        // Double-click to rename
        <span
          onDoubleClick={startEdit}
          title="Double-click to rename"
          style={{ flex: 1 }}
        >
          {tab.name}
        </span>
      )}

      {!tab.saved && !editing && (
        <span style={{ color: theme.accent, fontSize: 14, lineHeight: 1 }}>●</span>
      )}

      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        title="Close tab"
        style={{
          background: "none", border: "none", cursor: "pointer",
          color: "inherit", opacity: 0.4, display: "flex",
          padding: 0, flexShrink: 0,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
      >
        <X size={10} />
      </button>
    </div>
  );
}

export function TabBar({ theme, tabs, activeTabId, onSelect, onClose, onAdd, onRename }: Props) {
  return (
    <div
      className="cs-tabbar flex items-center overflow-x-auto flex-shrink-0"
      style={{ background: theme.sidebar, borderBottom: `1px solid ${theme.border}`, minHeight: 36 }}
    >
      {tabs.map((t) => (
        <TabItem
          key={t.id}
          tab={t}
          active={t.id === activeTabId}
          theme={theme}
          onSelect={() => onSelect(t.id)}
          onClose={() => onClose(t.id)}
          onRename={(name) => onRename(t.id, name)}
        />
      ))}

      <button
        onClick={onAdd}
        title="New tab"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: 36, height: 36, flexShrink: 0,
          background: "none", border: "none",
          borderLeft: `1px solid ${theme.border}`,
          cursor: "pointer", color: theme.muted,
        }}
      >
        <Plus size={13} />
      </button>
    </div>
  );
}
