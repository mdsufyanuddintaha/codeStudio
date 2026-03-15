import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import { writeFile, unlink, mkdir } from "fs/promises";
import { tmpdir } from "os";
import { join } from "path";
import { randomUUID } from "crypto";

const TIMEOUT = 8000;

type LangConfig = { ext: string; cmd: (f: string, dir: string) => string };

const LANGS: Record<string, LangConfig> = {
  javascript: { ext: "js",   cmd: (f)        => `node "${f}"` },
  typescript: { ext: "ts",   cmd: (f)        => `npx --yes tsx "${f}"` },
  python:     { ext: "py",   cmd: (f)        => `python3 "${f}"` },
};

function run(cmd: string): Promise<{ stdout: string; stderr: string; timedOut: boolean }> {
  return new Promise((resolve) => {
    let timedOut = false;
    const proc = exec(cmd, { timeout: TIMEOUT, maxBuffer: 512 * 1024 }, (err, stdout, stderr) => {
      resolve({ stdout: stdout || "", stderr: timedOut ? `Timed out after ${TIMEOUT / 1000}s` : (err ? stderr || err.message : stderr || ""), timedOut });
    });
    setTimeout(() => { timedOut = true; proc.kill(); }, TIMEOUT);
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.code || !body?.lang) {
    return NextResponse.json({ error: "Missing code or lang" }, { status: 400 });
  }

  const { code, lang } = body as { code: string; lang: string };
  const cfg = LANGS[lang];

  if (!cfg) {
    return NextResponse.json({
      stdout: "",
      stderr: "",
      info: `${lang.toUpperCase()} cannot be executed on the server.\nSupported: JavaScript, TypeScript, Python`,
      elapsed: 0,
    });
  }

  const dir = join(tmpdir(), "codestudio", randomUUID());
  await mkdir(dir, { recursive: true });
  const file = join(dir, `code.${cfg.ext}`);
  await writeFile(file, code, "utf8");

  const t0 = Date.now();
  const { stdout, stderr, timedOut } = await run(cfg.cmd(file, dir));
  const elapsed = Date.now() - t0;

  try { await unlink(file); } catch {}

  return NextResponse.json({ stdout: stdout.trim(), stderr: stderr.trim(), elapsed, timedOut });
}
