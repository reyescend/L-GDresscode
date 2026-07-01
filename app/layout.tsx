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
      <body className='font-sans min-h-screen overflow-x-hidden antialiased scroll-smooth bg-[#F3EEE7] text-[#342B26] selection:bg-[#6F7552] selection:text-[#F7F3EE] text-balance bg-fixed'>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(111,117,82,0.12),transparent_28%),radial-gradient(circle_at_top_right,rgba(95,125,120,0.08),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(178,100,60,0.05),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(106,46,59,0.04),transparent_44%),linear-gradient(to_bottom,#F3EEE7,#E7DDD1)]"
        />
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-[0.06] grain" />
        <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#6F7552]/35 to-transparent" />
        <main className="relative isolate min-h-screen overflow-hidden">{children}</main>
      </body>
    </html>
  );
}
