"use client";
import { useState, useCallback, useRef } from "react";
import { LANGUAGES, STARTER, LangId } from "@/lib/languages";

export interface Tab {
  id: number;
  name: string;
  lang: LangId;
  code: string;
  saved: boolean;
}

const INITIAL_TABS: Tab[] = [
  { id: 1, name: "index.html",  lang: "html",       code: STARTER.html,       saved: true },
  { id: 2, name: "style.css",   lang: "css",        code: STARTER.css,        saved: true },
  { id: 3, name: "script.js",   lang: "javascript", code: `// script.js\nfunction handleClick() {\n  alert("Hello from JS!");\n}\n`, saved: true },
  { id: 4, name: "app.py",      lang: "python",     code: STARTER.python,     saved: true },
  { id: 5, name: "types.ts",    lang: "typescript", code: STARTER.typescript, saved: true },
];

export function useEditorTabs() {
  const [tabs, setTabs] = useState<Tab[]>(INITIAL_TABS);
  const [activeTabId, setActiveTabId] = useState<number>(1);
  const counter = useRef(INITIAL_TABS.length + 1);

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  const updateCode = useCallback((code: string) => {
    setTabs((prev) =>
      prev.map((t) => t.id === activeTabId ? { ...t, code, saved: false } : t)
    );
  }, [activeTabId]);

  const saveTab = useCallback(() => {
    // Mark as saved
    setTabs((prev) =>
      prev.map((t) => t.id === activeTabId ? { ...t, saved: true } : t)
    );
    
    // Download the file to user's computer
    const tab = tabs.find((t) => t.id === activeTabId);
    if (tab) {
      const blob = new Blob([tab.code], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = tab.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }, [activeTabId, tabs]);

  const addTab = useCallback(() => {
    const id = counter.current++;
    const tab: Tab = { id, name: `untitled-${id}.js`, lang: "javascript", code: "// new file\n", saved: true };
    setTabs((prev) => [...prev, tab]);
    setActiveTabId(id);
  }, []);

  const closeTab = useCallback((id: number) => {
    setTabs((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((t) => t.id !== id);
      setActiveTabId((cur) => {
        if (cur !== id) return cur;
        const idx = prev.findIndex((t) => t.id === id);
        return (next[idx] ?? next[idx - 1] ?? next[0]).id;
      });
      return next;
    });
  }, []);

  // Rename any tab by id
  const renameTab = useCallback((id: number, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setTabs((prev) => prev.map((t) => t.id === id ? { ...t, name: trimmed } : t));
  }, []);

  const changeLanguage = useCallback((lang: LangId) => {
    const ext = LANGUAGES.find((l) => l.id === lang)?.ext ?? "txt";
    setTabs((prev) =>
      prev.map((t) => {
        if (t.id !== activeTabId) return t;
        const base = t.name.includes(".") ? t.name.split(".").slice(0, -1).join(".") : t.name;
        return { ...t, lang, name: `${base}.${ext}` };
      })
    );
  }, [activeTabId]);

  const loadStarter = useCallback((lang: LangId) => {
    const ext = LANGUAGES.find((l) => l.id === lang)?.ext ?? "txt";
    setTabs((prev) =>
      prev.map((t) => {
        if (t.id !== activeTabId) return t;
        const base = t.name.includes(".") ? t.name.split(".").slice(0, -1).join(".") : t.name;
        return { ...t, lang, name: `${base}.${ext}`, code: STARTER[lang] ?? "// start coding\n", saved: false };
      })
    );
  }, [activeTabId]);

  return {
    tabs, activeTab, activeTabId, setActiveTabId,
    updateCode, saveTab, addTab, closeTab,
    renameTab, changeLanguage, loadStarter,
  };
}