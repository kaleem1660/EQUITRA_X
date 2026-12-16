
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EQUITRA X | Investment Intelligence",
  description:
    "AI-powered equity research and investment intelligence platform."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
