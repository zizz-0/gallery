import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
// @ts-expect-error Next.js handles CSS side-effect imports.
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
  title: "Zoe Rizzo Photography",
  description: "Photo gallery",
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
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-797MM9MV9M');
          `}
        </Script>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-797MM9MV9M"
          strategy="afterInteractive"
        />
        {children}
        <footer className="border-t border-[#b39a81] px-5 py-8 text-neutral-700 sm:px-8">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-sm sm:flex-row sm:justify-center sm:gap-8">
            <a
              href="mailto:zoerizzo.photography@gmail.com"
              className="underline transition-colors hover:text-neutral-950"
            >
              zoerizzo.photography@gmail.com
            </a>
            <a
              href="tel:+19734799892"
              className="transition-colors hover:text-neutral-950"
            >
              973.479.9892
            </a>
            <a
              href="https://www.instagram.com/zzizz.zip/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-neutral-950"
            >
              Instagram: @zzizz.zip
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
