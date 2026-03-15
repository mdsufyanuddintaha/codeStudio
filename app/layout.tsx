import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeStudio",
  description: "Browser-based code editor — JS, TS, Python, HTML, CSS with live preview",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%23000' width='100' height='100'/><text x='50' y='70' font-size='60' text-anchor='middle' fill='%23fff' font-family='monospace'>&lt;/&gt;</text></svg>",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ fontFamily: "'JetBrains Mono', monospace" }}>{children}</body>
    </html>
  );
}