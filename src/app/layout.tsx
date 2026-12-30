import type { Metadata, Viewport } from "next";
import { ThemeScript, ThemeSync } from "@/components/Theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oakmere University Student Portal",
  description: "Final year project prototype: passwordless sign-in with continuous verification. Sample data only.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a2421" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh antialiased">
        <ThemeSync />
        {children}
      </body>
    </html>
  );
}
