import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import SimpleTabs from "@/components/Header";
import {
  MotionProvider,
  ScrollProgress,
} from "@/components/MotionPrimitives";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Bhavya Kashmira | Software Engineer",
  description:
    "Software Engineer and Full Stack Developer building scalable backend services and web applications. Currently at Tata 1mg.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.className} bg-[#050507] text-white antialiased overflow-x-clip`}
      >
        <MotionProvider>
          <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#050507]/75 backdrop-blur-xl">
            <div className="px-4 py-2.5 flex justify-center">
              <SimpleTabs />
            </div>
            <ScrollProgress />
          </header>
          <div>
            {children}
            <Analytics />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
