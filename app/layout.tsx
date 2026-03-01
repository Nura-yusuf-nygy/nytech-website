import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NYTECH AI & Software Solutions | AI Automation, ERP & POS Development",
  description:
    "Expert AI automation, ERP systems, and custom software development. Medical ERP, Retail POS, data analytics, and platform engineering. 24/7 support available.",
  keywords: "AI automation, ERP development, POS systems, custom software, data analytics, LLM applications, RAG, medical ERP, retail POS, cloud platforms, AI consulting",
  metadataBase: new URL("https://nytech.local"),
  authors: [{ name: "NYTECH AI & Software Solutions" }],
  openGraph: {
    title: "NYTECH AI & Software Solutions | Transform Your Business with AI",
    description:
      "Automation, AI, and data-driven applications. We turn your data into competitive advantage with intelligent software solutions.",
    url: "https://nytech.local",
    siteName: "NYTECH AI & Software Solutions",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
