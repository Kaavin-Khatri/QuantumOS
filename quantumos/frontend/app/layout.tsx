import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geist = Inter({
  subsets: ["latin"],
  variable: "--font-geist",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "QuantumOS | AI Battle Arena",
  description: "6 AI Models Battle. The Best Code Wins.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${jetBrainsMono.variable} scroll-smooth`}>
      <body className="font-geist antialiased bg-[#080B14] text-[#F9FAFB] relative overflow-x-hidden min-h-screen">
        
        {/* Animated Background Blobs */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
          <div className="absolute top-[20%] right-[-5%] w-[30rem] h-[30rem] bg-tertiary/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-10%] left-[20%] w-[40rem] h-[40rem] bg-secondary/15 rounded-full mix-blend-screen filter blur-[130px] animate-blob-slow"></div>
          <div className="absolute top-[50%] left-[50%] w-80 h-80 bg-blue-500/10 rounded-full mix-blend-screen filter blur-[90px] animate-blob-fast transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
