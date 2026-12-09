import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HJMH Website",
  description: "Next.js workspace for the HJMH website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
