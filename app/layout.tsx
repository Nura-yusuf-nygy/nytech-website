import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NYTECH AI & Software Solutions | AI Automation, ERP & POS Development",
  description:
    "NYTECH AI & Software Solutions delivers enterprise-grade AI automation, ERP, POS, and analytics platforms. Founded in 2025 and led by Nura Yusuf, we build polished systems for modern businesses.",
  keywords: "AI automation, ERP development, POS systems, custom software, data analytics, LLM applications, RAG, medical ERP, retail POS, cloud platforms, AI consulting",
  metadataBase: new URL("https://nytechai.com.ng"),
  authors: [{ name: "Nura Yusuf, NYTECH CEO" }],
  icons: {
    icon: "/NYTECH_LOGO.jpg",
    shortcut: "/NYTECH_LOGO.jpg",
    apple: "/NYTECH_LOGO.jpg",
  },
  openGraph: {
    title: "NYTECH AI & Software Solutions | Transform Your Business with AI",
    description:
      "Automation, AI, and data-driven applications. We turn your data into competitive advantage with intelligent software solutions.",
    url: "https://nytechai.com.ng",
    siteName: "NYTECH AI & Software Solutions",
    type: "website",
    images: [
      {
        url: "/NYTECH_LOGO.jpg",
        width: 1200,
        height: 630,
        alt: "NYTECH AI & Software Solutions logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NYTECH AI & Software Solutions | Transform Your Business with AI",
    description:
      "Automation, AI, and data-driven applications. We turn your data into competitive advantage with intelligent software solutions.",
    images: ["/NYTECH_LOGO.jpg"],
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
