import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Bold Origin Design Studio", template: "%s | Bold Origin" },
  description: "Independent creative design studio building distinctive brands and visual experiences. Where Bold Ideas Take Shape.",
  openGraph: {
    title: "Bold Origin Design Studio",
    description: "Where Bold Ideas Take Shape.",
    type: "website",
    images: ["/images/hero.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" id="top">
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">Skip to content</a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
