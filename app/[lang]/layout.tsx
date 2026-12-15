import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ui } from "@/content/ui";
import { site, siteText } from "@/content/site";
import { locales, pageMetadata, resolveLang } from "@/lib/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await resolveLang(params);
  const text = siteText[lang];
  return {
    metadataBase: new URL(site.url),
    ...pageMetadata(lang, "/", text.seoTitle, text.description),
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = await resolveLang(params);

  return (
    <html lang={lang} className={`${inter.variable} ${montserrat.variable}`}>
      <body className="min-h-full">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
        >
          {ui[lang].skipLink}
        </a>
        <div className="flex min-h-screen flex-col">
          <Header lang={lang} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer lang={lang} />
        </div>
      </body>
    </html>
  );
}
