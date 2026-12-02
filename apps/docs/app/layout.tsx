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
    default: "Ringfour CLI Documentation",
    template: "%s | Ringfour Docs",
  },
  description:
    "Install the Ringfour CLI, connect to a workspace, and publish and run Apps.",
  alternates: { canonical: "https://ringfour.eu/docs" },
  openGraph: {
    title: "Ringfour Documentation",
    description: "Install and use the Ringfour CLI.",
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
        <RootProvider theme={{ defaultTheme: "dark" }} search={{ options: { type: "static", api: "/docs/search-index.json" } }}>{children}</RootProvider>
      </body>
    </html>
  );
}
