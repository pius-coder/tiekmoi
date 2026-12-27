import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // www.tiekmoi.com répond au même contenu : on l'envoie vers l'adresse nue, en 301.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.tiekmoi.com" }],
        destination: "https://tiekmoi.com/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
