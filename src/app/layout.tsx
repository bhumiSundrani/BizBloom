import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BizBloom - Web Development Agency | Next.js & AI Solutions",
  description:
    "Transform your business with cutting-edge web development. We build high-converting digital experiences, SaaS platforms, and AI-powered applications. Based in India, serving global clients.",
  keywords: [
    "web development",
    "Next.js",
    "React",
    "SaaS development",
    "AI integration",
    "full-stack development",
    "web agency",
    "digital solutions",
  ],
  metadataBase: new URL("https://bizbloom.io"),
  openGraph: {
    title: "BizBloom - Web Development Agency",
    description:
      "Build high-converting digital experiences with BizBloom. Specializing in Next.js, SaaS, and AI integration.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BizBloom - Web Development Agency",
    description: "Transform your business with cutting-edge web development.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f0f23" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0f0f23]">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

