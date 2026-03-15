export type ThemeKey = "noir" | "blanc" | "aurora" | "ember";

export interface Theme {
  name: string;
  icon: string;
  bg: string;
  sidebar: string;
  panel: string;
  border: string;
  text: string;
  muted: string;
  dim: string;
  accent: string;
  accentBg: string;
  cursor: string;
  lineNum: string;
  selection: string;
  statusBar: string;
  tabActive: string;
  tab: string;
  tabText: string;
  tabActiveText: string;
  button: string;
  // syntax
  keyword: string;
  string: string;
  number: string;
  comment: string;
  func: string;
  operator: string;
  type: string;
}

export const THEMES: Record<ThemeKey, Theme> = {
  noir: {
    name: "Noir", icon: "◼",
    bg: "#0a0a0a", sidebar: "#111", panel: "#161616", border: "#252525",
    text: "#e8e8e8", muted: "#555", dim: "#333", accent: "#e8e8e8", accentBg: "#1f1f1f",
    cursor: "#fff", lineNum: "#333", selection: "#2a2a2a", statusBar: "#0d0d0d",
    tabActive: "#1a1a1a", tab: "#111", tabText: "#555", tabActiveText: "#e8e8e8",
    button: "#1f1f1f",
    keyword: "#c084fc", string: "#86efac", number: "#fb923c",
    comment: "#444", func: "#93c5fd", operator: "#f9a8d4", type: "#67e8f9",
  },
  blanc: {
    name: "Blanc", icon: "◻",
    bg: "#fff", sidebar: "#fafafa", panel: "#f5f5f5", border: "#e5e5e5",
    text: "#171717", muted: "#a3a3a3", dim: "#d4d4d4", accent: "#171717", accentBg: "#f0f0f0",
    cursor: "#000", lineNum: "#d4d4d4", selection: "#ebebeb", statusBar: "#f0f0f0",
    tabActive: "#fff", tab: "#f0f0f0", tabText: "#a3a3a3", tabActiveText: "#171717",
    button: "#f0f0f0",
    keyword: "#7c3aed", string: "#16a34a", number: "#ea580c",
    comment: "#a3a3a3", func: "#2563eb", operator: "#db2777", type: "#0891b2",
  },
  aurora: {
    name: "Aurora", icon: "◈",
    bg: "#0d1117", sidebar: "#0d1117", panel: "#161b22", border: "#21262d",
    text: "#c9d1d9", muted: "#484f58", dim: "#30363d", accent: "#58a6ff", accentBg: "#1c2128",
    cursor: "#58a6ff", lineNum: "#30363d", selection: "#264f78", statusBar: "#161b22",
    tabActive: "#0d1117", tab: "#161b22", tabText: "#8b949e", tabActiveText: "#c9d1d9",
    button: "#21262d",
    keyword: "#ff7b72", string: "#a5d6ff", number: "#f2cc60",
    comment: "#8b949e", func: "#d2a8ff", operator: "#ff7b72", type: "#79c0ff",
  },
  ember: {
    name: "Ember", icon: "◉",
    bg: "#1a0f00", sidebar: "#1f1200", panel: "#261700", border: "#3d2600",
    text: "#ffd9a3", muted: "#7a5c30", dim: "#4a3510", accent: "#ff8c00", accentBg: "#2e1c00",
    cursor: "#ff8c00", lineNum: "#4a3510", selection: "#3d2a00", statusBar: "#1a0f00",
    tabActive: "#2e1c00", tab: "#211400", tabText: "#7a5c30", tabActiveText: "#ffd9a3",
    button: "#2e1c00",
    keyword: "#ff6b35", string: "#ffd166", number: "#06d6a0",
    comment: "#7a5c30", func: "#f4a261", operator: "#e9c46a", type: "#2ec4b6",
  },
};
