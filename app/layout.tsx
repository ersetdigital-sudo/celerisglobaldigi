import type { Metadata } from "next";
import Script from "next/script";
import { Figtree, Space_Grotesk } from "next/font/google";
import "./globals.css";

const poppins = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const beVietnam = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Celeris Global Digi",
  description:
    "Isi ulang, tagihan, dan voucher game dengan total yang tampil sebelum bayar via QRIS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} ${beVietnam.variable}`}>
      <body>
        {children}
        <Script src="/celerisglobaldigi.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
