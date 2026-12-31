import type { Metadata, Viewport } from "next";
import { Asap, Fredoka } from "next/font/google";
import { CloudSync } from "@/components/cloud-sync";
import { accountsEnabled } from "@/lib/server/auth";
import "./globals.css";

const display = Fredoka({ variable: "--font-display", subsets: ["latin"] });
const body = Asap({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dale: espanhol para brasileiros",
  description: "Lições curtas de espanhol, focadas no que confunde quem fala português.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        {accountsEnabled && <CloudSync />}
      </body>
    </html>
  );
}
