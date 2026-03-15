"use client";
import { Theme, THEMES, ThemeKey } from "@/lib/themes";
import { LANGUAGES } from "@/lib/languages";
import { Tab } from "@/hooks/useEditorTabs";

interface Props {
  theme: Theme;
  themeKey: ThemeKey;
  tab: Tab;
  cursor: { line: number; col: number };
}

export function StatusBar({ theme, themeKey, tab, cursor }: Props) {
  const lang = LANGUAGES.find((l) => l.id === tab.lang)?.label ?? tab.lang;
  const lines = tab.code.split("\n").length;

  const item = (text: React.ReactNode) => (
    <span style={{ fontSize: 10, color: theme.muted, display: "flex", alignItems: "center", gap: 4 }}>
      {text}
    </span>
  );

  return (
    <div
      className="flex items-center justify-between px-3 flex-shrink-0"
      style={{ height: 24, background: theme.statusBar, borderTop: `1px solid ${theme.border}` }}
    >
      <div className="flex items-center gap-4">
        {item(<><span style={{ width: 7, height: 7, borderRadius: "50%", background: theme.accent, display: "inline-block" }} />{THEMES[themeKey].name}</>)}
        {item(lang)}
        {item(tab.saved ? "✓ Saved" : "● Unsaved")}
      </div>
      <div className="flex items-center gap-4">
        {item(`Ln ${cursor.line}, Col ${cursor.col}`)}
        {item(`${lines} lines`)}
        {item("UTF-8")}
        {item("Spaces: 2")}
      </div>
    </div>
  );
}
