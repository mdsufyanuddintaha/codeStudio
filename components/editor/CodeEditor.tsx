"use client";

import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useEditorTabs } from "@/hooks/useEditorTabs";
import { LangId } from "@/lib/languages";
import { TitleBar } from "./TitleBar";
import { Sidebar } from "./Sidebar";
import { TabBar } from "./TabBar";
import { Toolbar } from "./Toolbar";
import { EditorPane } from "./EditorPane";
import { PreviewPane } from "./PreviewPane";
import { OutputPanel, RunResult } from "./OutputPanel";
import { StatusBar } from "./StatusBar";

export function CodeEditor() {
  const { themeKey, theme, setTheme } = useTheme();
  const {
    tabs, activeTab, activeTabId, setActiveTabId,
    updateCode, saveTab, addTab, closeTab, changeLanguage, renameTab,
  } = useEditorTabs();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [fontSize, setFontSize] = useState(13);
  const [showPreview, setShowPreview] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [showOutput, setShowOutput] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });

  const handleRun = async () => {
    setIsRunning(true);
    setShowOutput(true);
    setResult(null);
    try {
      const res = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: activeTab.code, lang: activeTab.lang }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ stdout: "", stderr: "", error: `Network error: ${(err as Error).message}` });
    } finally {
      setIsRunning(false);
    }
  };

  const handleLangChange = (lang: LangId) => {
    changeLanguage(lang);
    if (lang === "html" || lang === "css") setShowPreview(true);
    else setShowPreview(false);
  };

  return (
    <div
      style={{
        display: "flex", flexDirection: "column",
        height: "100vh", width: "100vw", overflow: "hidden",
        background: theme.bg, color: theme.text,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      }}
    >
      <TitleBar
        theme={theme} themeKey={themeKey} setTheme={setTheme}
        sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}
      />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Sidebar — always has icon strip, panel slides open/closed */}
        <Sidebar
          theme={theme} themeKey={themeKey} setTheme={setTheme}
          tabs={tabs} activeTabId={activeTabId}
          onSelect={setActiveTabId}
          onRename={renameTab}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen((v) => !v)}
        />

        <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden", minWidth: 0 }}>
          <TabBar
            theme={theme} tabs={tabs} activeTabId={activeTabId}
            onSelect={setActiveTabId} onClose={closeTab} onAdd={addTab} onRename={renameTab}
          />

          <Toolbar
            theme={theme} tab={activeTab}
            isRunning={isRunning} showPreview={showPreview}
            onRun={handleRun} onChangeLang={handleLangChange}
            onSave={saveTab} onTogglePreview={() => setShowPreview((v) => !v)}
            fontSize={fontSize} setFontSize={setFontSize}
          />

          {/* Editor + optional preview split */}
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <EditorPane
              theme={theme} tab={activeTab} fontSize={fontSize}
              onChange={updateCode} onSave={saveTab} onCursor={setCursor}
            />
            {showPreview && (
              <PreviewPane theme={theme} tabs={tabs} />
            )}
          </div>

          <OutputPanel
            theme={theme} result={result}
            isOpen={showOutput} isRunning={isRunning}
            fontSize={fontSize} onClose={() => setShowOutput(false)}
          />

          <StatusBar
            theme={theme} themeKey={themeKey}
            tab={activeTab} cursor={cursor}
          />
        </div>
      </div>
    </div>
  );
}
