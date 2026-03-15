"use client";
import { Play, Copy, Check, Save, Loader2, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Theme } from "@/lib/themes";
import { LANGUAGES, LangId } from "@/lib/languages";
import { Tab } from "@/hooks/useEditorTabs";

const RUNNABLE: LangId[] = ["javascript", "typescript", "python"];

interface Props {
  theme: Theme;
  tab: Tab;
  isRunning: boolean;
  showPreview: boolean;
  onRun: () => void;
  onChangeLang: (lang: LangId) => void;
  onSave: () => void;
  onTogglePreview: () => void;
  fontSize: number;
  setFontSize: (n: number) => void;
}

export function Toolbar({
  theme, tab, isRunning, showPreview,
  onRun, onChangeLang, onSave, onTogglePreview,
  fontSize, setFontSize,
}: Props) {
  const [copied, setCopied] = useState(false);
  const canRun = RUNNABLE.includes(tab.lang as LangId);
  const canPreview = tab.lang === "html" || tab.lang === "css";

  const copy = () => {
    navigator.clipboard.writeText(tab.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const btn = (active = false, disabled = false): React.CSSProperties => ({
    display: "flex", alignItems: "center", gap: 5,
    padding: "3px 9px", borderRadius: 5, fontSize: 11,
    border: `1px solid ${active ? theme.accent : theme.border}`,
    background: active ? theme.accentBg : theme.button,
    color: disabled ? theme.dim : active ? theme.accent : theme.muted,
    cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: "inherit", opacity: disabled ? 0.5 : 1,
    whiteSpace: "nowrap",
  });

  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 flex-shrink-0 flex-wrap"
      style={{ background: theme.panel, borderBottom: `1px solid ${theme.border}` }}
    >
      {/* Run */}
      <button style={btn(false, !canRun || isRunning)} onClick={onRun} disabled={!canRun || isRunning} title={canRun ? "Run code" : "Not executable in browser"}>
        {isRunning
          ? <><Loader2 size={11} className="cs-spin" /> Running…</>
          : <><Play size={11} /> Run</>
        }
      </button>

      {/* Copy */}
      <button style={btn(copied)} onClick={copy}>
        {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
      </button>

      {/* Save */}
      <button style={btn()} onClick={onSave}>
        <Save size={11} /> Save
      </button>

      <div style={{ width: 1, height: 20, background: theme.border }} />

      {/* Language selector */}
      <select
        value={tab.lang}
        onChange={(e) => onChangeLang(e.target.value as LangId)}
        style={{
          background: theme.button, border: `1px solid ${theme.border}`,
          color: theme.text, borderRadius: 5, padding: "3px 8px",
          fontSize: 11, fontFamily: "inherit", cursor: "pointer", outline: "none",
        }}
      >
        {LANGUAGES.map((l) => (
          <option key={l.id} value={l.id}>{l.label}</option>
        ))}
      </select>

      {/* Preview toggle (HTML/CSS only) */}
      {(canPreview || showPreview) && (
        <button style={btn(showPreview)} onClick={onTogglePreview} title="Toggle live preview">
          {showPreview ? <><EyeOff size={11} /> Hide Preview</> : <><Eye size={11} /> Preview</>}
        </button>
      )}

      {/* Font size */}
      <div className="flex items-center gap-1 ml-auto">
        <button style={btn()} onClick={() => setFontSize(Math.max(10, fontSize - 1))}>A−</button>
        <span style={{ fontSize: 11, color: theme.muted, minWidth: 22, textAlign: "center" }}>{fontSize}</span>
        <button style={btn()} onClick={() => setFontSize(Math.min(22, fontSize + 1))}>A+</button>
      </div>
    </div>
  );
}
