"use client";
import { Menu } from "lucide-react";
import { Theme, THEMES, ThemeKey } from "@/lib/themes";

interface Props {
  theme: Theme;
  themeKey: ThemeKey;
  setTheme: (k: ThemeKey) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

export function TitleBar({ theme, themeKey, setTheme, sidebarOpen, setSidebarOpen }: Props) {
  return (
    <div
      className="flex items-center justify-between px-3 flex-shrink-0"
      style={{ height: 40, background: theme.statusBar, borderBottom: `1px solid ${theme.border}` }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", color: theme.muted, display: "flex", padding: 4 }}
        >
          <Menu size={14} />
        </button>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: theme.muted }}>
          ⌨ CODESTUDIO
        </span>
      </div>

      {/* Theme switcher */}
      <div className="flex items-center gap-1">
        {(Object.keys(THEMES) as ThemeKey[]).map((k) => (
          <button
            key={k}
            onClick={() => setTheme(k)}
            title={THEMES[k].name}
            style={{
              width: 28, height: 22, borderRadius: 4, fontSize: 10,
              border: `1px solid ${themeKey === k ? theme.accent : theme.border}`,
              background: themeKey === k ? theme.accentBg : "transparent",
              color: themeKey === k ? theme.accent : theme.muted,
              cursor: "pointer", fontFamily: "inherit",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.15s",
            }}
          >
            {THEMES[k].icon}
          </button>
        ))}
      </div>

      {/* Traffic lights */}
      <div className="flex items-center gap-1.5">
        {["#ff5f57","#febc2e","#28c840"].map((c) => (
          <span key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c, display: "inline-block" }} />
        ))}
      </div>
    </div>
  );
}
