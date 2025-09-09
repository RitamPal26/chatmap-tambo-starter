import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TamboProviderWrapper from "@/components/TamboProviderWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ChatMap - Tambo AI Demo",
  description: "Control maps with natural language using Tambo AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TamboProviderWrapper>
          {children}
        </TamboProviderWrapper>
      </body>
    </html>
  );
}
