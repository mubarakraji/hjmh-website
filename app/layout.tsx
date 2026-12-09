import type { Metadata } from "next";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { TemplateMotion } from "./components/template-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "HJMH Innovations | Printing & Branding in Abuja",
    template: "%s | HJMH Innovations",
  },
  description:
    "HJMH Innovations provides high-quality printing, production and branding solutions in Abuja, Nigeria.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SiteHeader />
        <TemplateMotion />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
