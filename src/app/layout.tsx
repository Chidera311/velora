import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import MotionProvider from "@/components/providers/MotionProvider";
import PageTransitionProvider from "@/components/providers/PageTransitionProvider";
import AuthProvider from "@/components/providers/AuthProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VELORA — Dream Bigger. Shop Bolder.",
  description:
    "VELORA is a futuristic luxury technology and fashion brand. Step into a world of limitless style, where innovation meets elegance.",
};

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-velora-black text-zinc-200 antialiased">
        <AuthProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <PageTransitionProvider>{children}</PageTransitionProvider>
            </SmoothScrollProvider>
          </MotionProvider>
        </AuthProvider>
      </body>
    </html>
  );
}