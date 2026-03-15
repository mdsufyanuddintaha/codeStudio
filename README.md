# ⌨ CodeStudio

Browser-based code editor built with **Next.js 14 + Tailwind CSS**.

## Features
- **5 languages**: JavaScript, TypeScript, Python, HTML, CSS
- **4 themes**: Noir, Blanc, Aurora, Ember  
- **Live preview**: HTML + auto-inlines linked `style.css` and `script.js`
- **Run code**: JS/TS/Python executed server-side via `/api/run`
- **Multi-tab** editing with unsaved indicators
- **Syntax highlighting**, line numbers, cursor position
- **Responsive** with collapsible sidebar

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Usage

### HTML + CSS + JS linked preview
1. Edit `index.html` — it already has `<link href="style.css">` and `<script src="script.js">`
2. Edit `style.css` and `script.js` in their own tabs
3. Click **Preview** on the HTML tab — it inlines all linked files automatically

### Running code
- **JavaScript / TypeScript / Python** — click **Run**, output appears in the panel below
- **HTML / CSS** — use the **Preview** button instead

## Deployment
```bash
vercel deploy   # JS/TS work on Vercel; Python needs a container (Railway, Fly.io)
```
