import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

describe("redirection de www vers l'adresse nue", () => {
  it("envoie www.tiekmoi.com vers tiekmoi.com en 301, chemin et requête conservés", async () => {
    const redirects = await nextConfig.redirects?.();
    expect(redirects).toEqual([
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.tiekmoi.com" }],
        destination: "https://tiekmoi.com/:path*",
        statusCode: 301,
      },
    ]);
  });
});
