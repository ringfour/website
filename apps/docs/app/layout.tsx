import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootProvider } from "fumadocs-ui/provider/next";
import "@ringfour/design/tokens.css";
import "@ringfour/design/primitives.css";
import "fumadocs-ui/style.css";
import "./globals.css";
export const metadata: Metadata = {
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL("https://ringfour.eu"),
  title: {
    default: "Ringfour Documentation — Build Your First Robot App",
    template: "%s | Ringfour Docs",
  },
  description:
    "Build robot applications with the Ringfour SDK. Learn installation, profiles, capabilities, and the Python client.",
  alternates: { canonical: "https://ringfour.eu/docs" },
  openGraph: {
    title: "Ringfour Documentation",
    description: "Build your first robot application.",
    url: "https://ringfour.eu/docs",
    siteName: "Ringfour",
    type: "website",
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <RootProvider search={{ options: { type: "static", api: "/docs/search-index.json" } }}>{children}</RootProvider>
      </body>
    </html>
  );
}
