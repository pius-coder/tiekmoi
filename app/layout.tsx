import type { Metadata, Viewport } from "next";
import { UIProvider } from "@/components/ui/provider";
import { themeScript } from "@/lib/theme-script";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tiekmoi.com"),
  title: { default: "tiekMoi", template: "%s · tiekMoi" },
  description: "La page de votre entreprise, dans un QR code.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f4f8" },
    { media: "(prefers-color-scheme: dark)", color: "#080a0f" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}
