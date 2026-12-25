import type { Metadata, Viewport } from "next"
import { Inter, Manrope } from "next/font/google"
import { Suspense } from "react"
import { HeaderFallback } from "@/components/layout/header-fallback"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { brand } from "@/lib/brand"
import "./globals.css"

const themeBoot = `(function(){var key="wishloom-theme";function stored(){try{return localStorage.getItem(key)}catch(e){return null}}function system(){return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function paint(theme,override){document.documentElement.dataset.theme=theme;if(!override)return;var color=theme==="light"?"#fff9f0":"#12101c";var nodes=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<nodes.length;i++){nodes[i].setAttribute("content",color);nodes[i].removeAttribute("media")}}function apply(){var choice=stored();var override=choice==="light"||choice==="dark";paint(override?choice:system(),override)}try{apply();if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply);var mq=matchMedia("(prefers-color-scheme: dark)");var onChange=function(){apply()};if(mq.addEventListener)mq.addEventListener("change",onChange);else if(mq.addListener)mq.addListener(onChange)}catch(e){}})();`

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — Clear wishes, thoughtful giving`,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.name,
  openGraph: {
    title: `${brand.name} — Clear wishes, thoughtful giving`,
    description: brand.description,
    siteName: brand.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: `${brand.name} — Clear wishes, thoughtful giving`,
    description: brand.description,
  },
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff9f0" },
    { media: "(prefers-color-scheme: dark)", color: "#12101c" },
  ],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Suspense fallback={<HeaderFallback />}>
          <SiteHeader />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
