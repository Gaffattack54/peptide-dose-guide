import type { Metadata } from "next";
import localFont from "next/font/local";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const serif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Dose calculator + syringe guide",
  description:
    "Reconstitution math, insulin-syringe units, and which barrel to use. Educational only — not medical advice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${serif.variable} antialiased`}>
        <header className="shell flex items-center justify-between py-5">
          <a href="/" className="font-serif text-xl text-ink">
            Lumen
          </a>
          <a href="/calculator" className="text-sm font-semibold text-teal">
            Open converter
          </a>
        </header>
        {children}
      </body>
    </html>
  );
}
