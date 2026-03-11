import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SkyHawk Public School",
  description: "Empowering the next generation with modern education, state-of-the-art facilities, and a visionary approach to learning.",
};

import AuthProvider from "@/lib/AuthProvider";
import { ThemeProvider } from "@/lib/ThemeProvider";
import { LoadingProvider } from "@/lib/LoadingProvider";
import ClientThreeBackground from "@/components/three/ClientThreeBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >

        <AuthProvider>
          <ThemeProvider>
            <LoadingProvider>
              <ClientThreeBackground />
              {children}
            </LoadingProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
