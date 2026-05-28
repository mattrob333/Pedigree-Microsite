import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pedigree Investor Microsite",
  description: "Private investor microsite for Pedigree, the Responsibility Layer for AI Agent Governance."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
