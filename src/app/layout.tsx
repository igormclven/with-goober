import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GooberRegistry } from "@/components/goober-registry";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goober Theme Lab",
  description: "An interactive SSR and theming playground for Goober and Next.js.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <GooberRegistry>{children}</GooberRegistry>
        </ThemeProvider>
      </body>
    </html>
  );
}
