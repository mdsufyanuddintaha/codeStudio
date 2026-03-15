"use client";

import { useMemo } from "react";
import { Tab } from "@/hooks/useEditorTabs";
import { Theme } from "@/lib/themes";
import { RefreshCw } from "lucide-react";

interface Props {
  theme: Theme;
  tabs: Tab[];
}

/**
 * Builds a single self-contained HTML document by:
 *  1. Finding the HTML tab (or using a blank shell)
 *  2. Inlining every <link rel="stylesheet" href="*.css"> with a matching CSS tab
 *  3. Inlining every <script src="*.js"> with a matching JS tab
 */
function buildDocument(tabs: Tab[]): string {
  const htmlTab = tabs.find((t) => t.lang === "html");
  if (!htmlTab) {
    return `<html><body style="font-family:system-ui;padding:2rem;color:#888">
      <p>Open or create an HTML tab to see the preview.</p>
    </body></html>`;
  }

  let html = htmlTab.code;

  // Inline CSS links
  html = html.replace(/<link\s[^>]*rel=["']stylesheet["'][^>]*>/gi, (tag) => {
    const m = tag.match(/href=["']([^"']+)["']/i);
    if (!m) return tag;
    const filename = m[1].replace(/^\.?\//, "").split("/").pop() ?? "";
    const cssTab = tabs.find(
      (t) => t.lang === "css" && t.name.split("/").pop() === filename
    );
    if (!cssTab) return tag;
    return `<style>\n${cssTab.code}\n</style>`;
  });

  // Inline JS scripts
  html = html.replace(/<script\s[^>]*src=["']([^"']+)["'][^>]*><\/script>/gi, (tag, src) => {
    const filename = src.replace(/^\.?\//, "").split("/").pop() ?? "";
    const jsTab = tabs.find(
      (t) => (t.lang === "javascript" || t.lang === "typescript") &&
             t.name.split("/").pop() === filename
    );
    if (!jsTab) return tag;
    return `<script>\n${jsTab.code}\n</script>`;
  });

  return html;
}

export function PreviewPane({ theme, tabs }: Props) {
  const doc = useMemo(() => buildDocument(tabs), [tabs]);

  const srcDoc = doc;

  return (
    <div
      className="flex flex-col flex-1 overflow-hidden"
      style={{ background: theme.bg, borderLeft: `1px solid ${theme.border}` }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-2 px-3 flex-shrink-0"
        style={{
          height: 36,
          background: theme.panel,
          borderBottom: `1px solid ${theme.border}`,
          fontSize: 11,
          color: theme.muted,
        }}
      >
        <RefreshCw size={11} />
        <span className="font-semibold tracking-wider uppercase" style={{ fontSize: 10 }}>
          Live Preview
        </span>
        <span style={{ marginLeft: "auto", fontSize: 10 }}>HTML + CSS + JS</span>
      </div>

      {/* iframe */}
      <iframe
        key={srcDoc}          // re-mount when document changes
        srcDoc={srcDoc}
        title="Live preview"
        sandbox="allow-scripts allow-modals"
        style={{
          flex: 1,
          border: "none",
          background: "#fff",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
