import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Leilani & Gerson | Wedding Guest Guide",
    template: "%s | Leilani & Gerson",
  },
  description:
    "A luxury editorial wedding guest guide for Leilani & Gerson featuring the dress code, curated wardrobe inspiration, color palette, registry, FAQs, and celebration details inspired by timeless Mediterranean elegance.",
};

export const viewport: Viewport = {
  themeColor: "#6F7552",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-sans min-h-screen overflow-x-hidden antialiased scroll-smooth bg-[#F3EEE7] text-[#342B26] selection:bg-[#6F7552] selection:text-[#F7F3EE] text-balance bg-fixed">
        {children}
      </body>
    </html>
  );
}
