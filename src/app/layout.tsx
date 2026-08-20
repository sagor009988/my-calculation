import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { SITE_CONFIG } from "@/lib/config/site";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} - Salary, Tax & Loan Calculators`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.subtitle,
  keywords: [
    "Bangladesh salary calculator",
    "salary tax calculator",
    "take home salary calculator",
    "gross salary calculator",
    "net salary calculator",
    "loan calculator",
    "EMI calculator",
    "income tax calculator",
    "savings calculator",
    "compound interest calculator",
  ],
  metadataBase: new URL(SITE_CONFIG.domain),
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.subtitle,
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    locale: "en_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.subtitle,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white min-h-screen flex flex-col selection:bg-emerald-500 selection:text-white">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
