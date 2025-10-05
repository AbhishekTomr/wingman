import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/context/Providers";
import TopNav from "@/components/layout/TopNav";

export const metadata: Metadata = {
  title: "Wingman - Your ultimate co-pilot in love",
  description:
    "Meet Wingman — A Next.js-powered dating app that helps you find your perfect match with ease and style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased h-full flex flex-col`}>
        <Providers>
          <TopNav />
          <main className="flex-1">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
