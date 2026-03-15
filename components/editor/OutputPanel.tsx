"use client";
import { useRef, useState, useCallback } from "react";
import { X, Terminal, AlertCircle, CheckCircle, Clock, GripHorizontal } from "lucide-react";
import { Theme } from "@/lib/themes";

export interface RunResult {
  stdout: string;
  stderr: string;
  elapsed?: number;
  info?: string;
  error?: string;
}

interface Props {
  theme: Theme;
  result: RunResult | null;
  isOpen: boolean;
  isRunning: boolean;
  fontSize: number;
  onClose: () => void;
}

const MIN_H = 80;
const MAX_H = 600;
const DEFAULT_H = 200;

export function OutputPanel({ theme, result, isOpen, isRunning, fontSize, onClose }: Props) {
  const [pane, setPane] = useState<"out" | "err">("out");
  const [height, setHeight] = useState(DEFAULT_H);
  const dragStartY = useRef<number | null>(null);
  const dragStartH = useRef<number>(DEFAULT_H);
  const hasErr = !!(result?.stderr);

  // ── Drag-to-resize ──────────────────────────────────────────────────────────
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    dragStartY.current = e.clientY;
    dragStartH.current = height;

    const onMove = (me: MouseEvent) => {
      if (dragStartY.current === null) return;
      const delta = dragStartY.current - me.clientY; // drag up = bigger
      const next = Math.min(MAX_H, Math.max(MIN_H, dragStartH.current + delta));
      setHeight(next);
    };
    const onUp = () => {
      dragStartY.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [height]);

  // ── Touch drag ──────────────────────────────────────────────────────────────
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    dragStartY.current = e.touches[0].clientY;
    dragStartH.current = height;

    const onMove = (te: TouchEvent) => {
      if (dragStartY.current === null) return;
      const delta = dragStartY.current - te.touches[0].clientY;
      const next = Math.min(MAX_H, Math.max(MIN_H, dragStartH.current + delta));
      setHeight(next);
    };
    const onEnd = () => {
      dragStartY.current = null;
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
    };
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onEnd);
  }, [height]);

  const tabBtn = (label: string, p: "out" | "err", badge?: boolean) => (
    <button
      key={p}
      onClick={() => setPane(p)}
      style={{
        background: "none", border: "none", cursor: "pointer", fontFamily: "inherit",
        fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
        borderBottom: `2px solid ${pane === p ? theme.accent : "transparent"}`,
        color: pane === p ? theme.accent : theme.muted,
        padding: "0 10px", height: "100%",
        display: "flex", alignItems: "center", gap: 4,
      }}
    >
      {label}
      {badge && (
        <span style={{ background: theme.keyword, color: "#fff", borderRadius: 9, fontSize: 9, padding: "1px 5px" }}>!</span>
      )}
    </button>
  );

  const body = () => {
    if (isRunning) return <span style={{ color: theme.muted }}>Running…</span>;
    if (!result) return null;
    if (result.error) return <span style={{ color: theme.keyword }}>{result.error}</span>;
    if (pane === "err") {
      return result.stderr
        ? <span style={{ color: theme.keyword }}>{result.stderr}</span>
        : <span style={{ color: theme.muted }}>No errors ✓</span>;
    }
    const text = result.info || result.stdout;
    if (!text) return <span style={{ color: theme.muted }}>// No output</span>;
    return <span style={{ color: result.info ? theme.number : theme.string }}>{text}</span>;
  };

  if (!isOpen) return null;

  return (
    <div
      className="flex-shrink-0"
      style={{ height, display: "flex", flexDirection: "column", background: theme.panel, borderTop: `1px solid ${theme.border}` }}
    >
      {/* ── Resize handle ── */}
      <div
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        title="Drag to resize"
        style={{
          height: 6, flexShrink: 0, cursor: "ns-resize",
          background: "transparent", display: "flex", alignItems: "center", justifyContent: "center",
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        <GripHorizontal size={12} style={{ color: theme.dim, pointerEvents: "none" }} />
      </div>

      {/* ── Header ── */}
      <div
        className="flex items-center flex-shrink-0"
        style={{ height: 30, borderBottom: `1px solid ${theme.border}` }}
      >
        <span style={{ padding: "0 8px", color: theme.muted, display: "flex" }}>
          <Terminal size={10} />
        </span>
        {tabBtn("Output", "out")}
        {tabBtn("Errors", "err", hasErr)}

        {result?.elapsed != null && (
          <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4, color: theme.muted, fontSize: 10, paddingRight: 8 }}>
            {hasErr
              ? <AlertCircle size={10} style={{ color: theme.keyword }} />
              : <CheckCircle size={10} style={{ color: theme.string }} />}
            <Clock size={10} />{result.elapsed}ms
          </span>
        )}

        <button
          onClick={onClose}
          style={{ background: "none", border: "none", cursor: "pointer", color: theme.muted, display: "flex", padding: "0 8px" }}
        >
          <X size={12} />
        </button>
      </div>

      {/* ── Body ── */}
      <div style={{ overflow: "auto", flex: 1, padding: "8px 12px" }}>
        <pre style={{
          margin: 0, fontSize: fontSize - 1, lineHeight: 1.65,
          whiteSpace: "pre-wrap", wordBreak: "break-word",
          fontFamily: "inherit", color: theme.text,
        }}>
          {body()}
        </pre>
      </div>
    </div>
  );
}
