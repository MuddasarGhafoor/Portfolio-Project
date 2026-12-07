// src/app/layout.tsx

import type { Metadata } from "next";
import { Fira_Code, Lobster } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/main/LayoutWrapper";
import { DataProvider } from "@/context/DataContext";

const firaCode = Fira_Code({ 
  subsets: ["latin"],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-fira-code',
});

const lobster = Lobster({
  subsets: ["latin"],
  display: 'swap',
  weight: ['400'],
  variable: '--font-lobster',
});

export const metadata: Metadata = {
  title: "Furqan | AI/ML Developer",
  description: "Building intelligent solutions with Artificial Intelligence and Machine Learning",
  keywords: "AI, ML, Developer, Full Stack, Deep Learning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${firaCode.variable} ${lobster.variable}`}>
      <body className={`${firaCode.className} antialiased`}>
        <DataProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </DataProvider>
      </body>
    </html>
  );
}