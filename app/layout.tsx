import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Young Minds Research Foundation | Where Young Ideas Become Research",
  description:
    "YMRF empowers elementary, middle, and high school students to explore STEM research through mentorship, hands-on projects, and real scientific events. Join our research programs, boot camps, and hackathons.",
  keywords: [
    "STEM research",
    "elementary and middle school students",
    "mentorship",
    "science education",
    "research programs",
    "hackathons",
  ],
  openGraph: {
    title: "Young Minds Research Foundation",
    description: "Where Young Ideas Become Research - Empowering elementary, middle, and high school students in STEM",
    type: "website",
    locale: "en_US",
    siteName: "YMRF",
  },
  twitter: {
    card: "summary_large_image",
    title: "Young Minds Research Foundation",
    description: "Where Young Ideas Become Research",
  },
  icons: {
    icon: [
      {
        url: "/favicon_io/favicon-32x32.png?v=2",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon_io/favicon-16x16.png?v=2",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon_io/favicon.ico?v=2",
        sizes: "any",
      },
    ],
    apple: [
      {
        url: "/favicon_io/apple-touch-icon.png?v=2",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/favicon_io/site.webmanifest?v=2",
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
