import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ToasterProvider } from "@/components/ToasterProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Component Builder",
  description: "Generate React components with the Cursor SDK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}
      >
        {children}
        <ToasterProvider />
      </body>
    </html>
  );
}
