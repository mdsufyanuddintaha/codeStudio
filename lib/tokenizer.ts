import type { Theme } from "./themes";

// Safe HTML escape — only called on raw source text
function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

interface Token {
  start: number;
  end: number;
  color: string;
}

function findTokens(source: string, patterns: [RegExp, string][]): Token[] {
  const tokens: Token[] = [];
  for (const [re, color] of patterns) {
    // Always use a fresh regex with global flag
    const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    let m: RegExpExecArray | null;
    while ((m = g.exec(source)) !== null) {
      if (m[0].length === 0) { g.lastIndex++; continue; }
      tokens.push({ start: m.index, end: m.index + m[0].length, color });
    }
  }
  // Sort by start, prefer longer match on tie
  tokens.sort((a, b) => a.start - b.start || b.end - a.end);
  return tokens;
}

function buildHtml(source: string, tokens: Token[]): string {
  const result: string[] = [];
  let pos = 0;
  const used: boolean[] = new Array(source.length).fill(false);

  for (const tok of tokens) {
    if (tok.start < pos) continue; // already covered
    // Check overlap
    let overlap = false;
    for (let i = tok.start; i < tok.end; i++) {
      if (used[i]) { overlap = true; break; }
    }
    if (overlap) continue;

    // Flush plain text before this token
    if (tok.start > pos) {
      result.push(esc(source.slice(pos, tok.start)));
    }
    const raw = source.slice(tok.start, tok.end);
    result.push(`<span style="color:${tok.color}">${esc(raw)}</span>`);
    for (let i = tok.start; i < tok.end; i++) used[i] = true;
    pos = tok.end;
  }
  // Remaining plain text
  if (pos < source.length) result.push(esc(source.slice(pos)));
  return result.join("");
}

function patternsFor(lang: string, t: Theme): [RegExp, string][] {
  switch (lang) {
    case "javascript":
    case "typescript":
      return [
        [/\/\/[^\n]*/,                                                                     t.comment],
        [/\/\*[\s\S]*?\*\//,                                                               t.comment],
        [/`(?:[^`\\]|\\.)*`/,                                                              t.string],
        [/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/,                                           t.string],
        [/\b(async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|finally|for|from|function|if|import|in|instanceof|let|new|of|return|static|super|switch|this|throw|try|typeof|var|void|while|with|yield|null|undefined|true|false|interface|type|implements|enum|declare|abstract|readonly|override|satisfies|keyof|infer|never|unknown|any)\b/, t.keyword],
        [/\b(console|Promise|Array|Object|Map|Set|JSON|Math|Date|Error|Symbol|RegExp|Number|String|Boolean|parseInt|parseFloat|isNaN|isFinite|setTimeout|clearTimeout|setInterval|clearInterval|fetch|window|document|globalThis|process|Buffer|module|exports|require)\b/, t.type],
        [/\b([A-Z][a-zA-Z0-9_]*)\b/,                                                      t.type],
        [/\b([a-zA-Z_$][a-zA-Z0-9_$]*)(?=\s*\()/,                                        t.func],
        [/\b\d+\.?\d*([eE][+-]?\d+)?\b|0x[0-9a-fA-F]+\b/,                                t.number],
        [/[+\-*/%=<>!&|^~?:]+/,                                                           t.operator],
      ];

    case "python":
      return [
        [/#[^\n]*/,                                                                         t.comment],
        [/"""[\s\S]*?"""|'''[\s\S]*?'''/,                                                  t.string],
        [/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/,                                           t.string],
        [/\b(and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield|None|True|False|self|cls|super|property|staticmethod|classmethod)\b/, t.keyword],
        [/@[\w.]+/,                                                                         t.func],
        [/\b([A-Z][a-zA-Z0-9_]*)\b/,                                                      t.type],
        [/\b([a-z_][a-zA-Z0-9_]*)(?=\s*\()/,                                              t.func],
        [/\b\d+\.?\d*([eE][+-]?\d+)?\b/,                                                  t.number],
        [/[+\-*/%=<>!&|^~@]+/,                                                             t.operator],
      ];

    case "html":
      return [
        [/<!--[\s\S]*?-->/,                                                                 t.comment],
        [/"[^"]*"|'[^']*'/,                                                                t.string],
        [/<\/?[a-zA-Z][a-zA-Z0-9-]*/,                                                     t.keyword],
        [/\b(class|id|href|src|alt|type|name|value|placeholder|rel|defer|async|crossorigin|lang|charset|content|style|onclick|onload|data-[a-z-]+|aria-[a-z-]+)(?=\s*=)/i, t.func],
        [/>/,                                                                               t.keyword],
        [/&[a-zA-Z]+;|&#\d+;/,                                                            t.operator],
      ];

    case "css":
      return [
        [/\/\*[\s\S]*?\*\//,                                                               t.comment],
        [/"[^"]*"|'[^']*'/,                                                                t.string],
        [/@[a-zA-Z][\w-]*/,                                                                t.keyword],
        [/(?:^|[{;,\s])([\w-]+)\s*(?=:(?!:))/m,                                           t.func],
        [/#[0-9a-fA-F]{3,8}\b/,                                                            t.string],
        [/\b(rgb|rgba|hsl|hsla|oklch|linear-gradient|radial-gradient)\s*(?=\()/,           t.func],
        [/\b\d+\.?\d*(px|em|rem|%|vh|vw|dvh|dvw|ch|ex|deg|turn|rad|s|ms|fr|pt|pc)?\b/,   t.number],
        [/[{}:;,]/,                                                                         t.operator],
        [/var\(--[\w-]+\)/,                                                                 t.type],
        [/--[\w-]+(?=\s*:)/,                                                                t.type],
      ];

    default:
      return [];
  }
}

export function tokenize(source: string, lang: string, theme: Theme): string {
  if (!source) return "";
  const patterns = patternsFor(lang, theme);
  if (patterns.length === 0) return esc(source);
  const tokens = findTokens(source, patterns);
  return buildHtml(source, tokens);
}
