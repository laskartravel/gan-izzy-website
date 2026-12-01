import type { Metadata } from "next";
import { Baloo_2, Fredoka, Nunito_Sans } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/site.config";
import "./globals.css";

const display = Baloo_2({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display" });
const body = Nunito_Sans({ subsets: ["latin"], variable: "--font-body" });
const fun = Fredoka({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-fun" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Jewish Day Camp in Newtown, Bucks County, PA`, template: `%s | ${site.name}` },
  description: "Gan Izzy Day Camp of Bucks County: a day camp for Jewish children in Newtown, PA, with swimming, sports, trips twice a week, workshops and Jewish pride.",
  alternates: { canonical: "/" },
  robots: process.env.ALLOW_INDEXING === "1" ? undefined : { index: false, follow: false },
  openGraph: { siteName: site.longName, type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${fun.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
