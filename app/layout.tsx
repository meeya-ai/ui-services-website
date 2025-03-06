import "./globals.css"
import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Script from "next/script"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Meeya | AI-Powered Playables",
  description: "Stanford-born company using AI agents to unlock new forms of advertising",
  keywords: [
    "Meeya",
    "AI",
    "playable ads",
    "game studios",
    "ad automation",
    "AI marketing",
    "game advertising",
    "digital marketing",
    "AI agents",
    "game development",
  ],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "Meeya | AI-Powered Playables",
    description: "Stanford-born company using AI agents to unlock new forms of advertising",
    url: "https://meeya.com",
    siteName: "Meeya",
    images: [
      {
        url: "https://meeya.com/images/logo.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meeya | AI-Powered Playables",
    description: "Stanford-born company using AI agents to unlock new forms of advertising",
    images: ["https://meeya.com/images/logo.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Google Analytics */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-LVC8XQR4RN" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LVC8XQR4RN');
          `}
        </Script>
      </head>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="dark">{children}</ThemeProvider>
      </body>
    </html>
  )
}

