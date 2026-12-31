import type { Metadata, Viewport } from "next";
import { Asap, Sansita } from "next/font/google";
import "./globals.css";

const display = Sansita({ variable: "--font-display", weight: ["700", "800"], subsets: ["latin"] });
const body = Asap({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dale: espanhol para brasileiros",
  description: "Lições curtas de espanhol, focadas no que confunde quem fala português.",
};

export const viewport: Viewport = { themeColor: "#1d3fa5" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
