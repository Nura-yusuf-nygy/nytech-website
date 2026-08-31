import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NYTECH AI & Software Solutions | AI Automation, Software Development, Digital Marketing",
  description:
    "NYTECH is an AI and software technology company specializing in intelligent automation, AI agents, software development, digital marketing automation, and AI education. Transform your business with cutting-edge solutions.",
  keywords: "AI, AI automation, AI agents, software development, digital marketing automation, web development, AI education, Nytech AI Academy, artificial intelligence, machine learning, Nigeria AI company",
  metadataBase: new URL("https://nytechai.com.ng"),
  authors: [{ name: "Engr. Nura Yusuf, NYTECH Founder & CEO" }],
  icons: {
    icon: "/NYTECH_LOGO.jpg",
    shortcut: "/NYTECH_LOGO.jpg",
    apple: "/NYTECH_LOGO.jpg",
  },
  openGraph: {
    title: "NYTECH AI & Software Solutions | Intelligent Automation & Digital Transformation",
    description:
      "We build AI-powered software, intelligent agents, and automation systems that transform how businesses operate. Discover our solutions, projects, and training programs.",
    url: "https://nytechai.com.ng",
    siteName: "NYTECH AI & Software Solutions",
    type: "website",
    images: [
      {
        url: "/NYTECH_LOGO.jpg",
        width: 1200,
        height: 630,
        alt: "NYTECH AI & Software Solutions - Transforming Business with AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NYTECH AI & Software Solutions",
    description:
      "AI automation, software development, and digital transformation. Building intelligent solutions for modern businesses.",
    images: ["/NYTECH_LOGO.jpg"],
  },
  robots: { index: true, follow: true },
  viewport: { width: "device-width", initialScale: 1, maximumScale: 5 },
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
