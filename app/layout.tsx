import type React from "react"
import type { Metadata } from "next"
import { Lexend } from "next/font/google" // Import Lexend font
import "./globals.css"

const lexend = Lexend({ subsets: ["latin"] }) // Initialize Lexend font

export const metadata: Metadata = {
  title: "Cluely - AI that helps before you even ask",
  description:
    "Cluely uses your screen and audio to provide intelligence during meetings, sales calls, and everything on your computer.",
  keywords: "AI assistant, proactive AI, screen monitoring, meeting assistant, sales calls",
  authors: [{ name: "Cluely Team" }],
  openGraph: {
    title: "Cluely - AI that helps before you even ask",
    description:
      "Cluely uses your screen and audio to provide intelligence during meetings, sales calls, and everything on your computer.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cluely - AI that helps before you even ask",
    description:
      "Cluely uses your screen and audio to provide intelligence during meetings, sales calls, and everything on your computer.",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={lexend.className}>{children}</body> {/* Apply Lexend font */}
    </html>
  )
}
