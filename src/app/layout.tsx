import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SocialsPill } from "@/components/layout/SocialsPill";
import { SITE_URL, site } from "@/data/site";
import { fontVariables } from "@/fonts";
import { introScript } from "@/lib/intro";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  // Lets Google show the large picture in results
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  openGraph: { type: "website", siteName: site.name, locale: "en_NG" },
  twitter: { card: "summary_large_image", creator: "@Oluwatobicodes" },
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <body className="relative">
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        {/* Follows the device theme until the visitor picks one */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="mx-auto min-h-dvh max-w-[788px] px-6 pt-36 pb-40 md:pb-28 lg:pt-36">
            {children}
          </main>
          <Footer />
          <SocialsPill />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
