import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GET } from "@/app/(public)/b/yamodrive/route";

const publicDir = join(process.cwd(), "public");
const script = readFileSync(join(publicDir, "demo/yamodrive/page.js"), "utf8");

describe("/b/yamodrive", () => {
  it("répond une page complète, jamais indexée", async () => {
    const response = GET();
    const html = await response.text();
    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(html.startsWith("<!DOCTYPE html>")).toBe(true);
    expect(html).toContain('<meta name="robots" content="noindex,nofollow">');
  });

  it("dit que la proposition n'est pas officielle et que les prix sont des exemples", async () => {
    const html = await GET().text();
    expect(html).toContain("Proposition non officielle");
    expect(html).toContain("Prix d’exemple");
  });

  it("ne demande que des fichiers présents dans public/", async () => {
    const html = await GET().text();
    const files = new Set(`${html}\n${script}`.match(/\/demo\/yamodrive\/[\w.-]+/g));
    expect(files.size).toBeGreaterThan(24);
    expect([...files].filter((file) => !existsSync(join(publicDir, file)))).toEqual([]);
  });

  it("n'appelle aucune IA tant qu'elle n'est pas branchée côté serveur", async () => {
    expect(script).toContain("branchee: false");
    expect(await GET().text()).not.toContain("DeepSeek");
  });
});
