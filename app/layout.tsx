import type React from "react"
import type { Metadata } from "next"
import { Lexend } from "next/font/google"
import "./globals.css"

const lexend = Lexend({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL('https://saleslift.ai'),
  title: "Saleslift - AI that Leads Your Meetings—Not Just Logs Them",
  description:
    "Saleslift joins your Google Meet, speaks like a top sales rep, shares decks on cue, tackles objections, and books next steps—all in real time.",
  keywords: "AI sales rep, meeting assistant, autonomous host, sales automation, voice AI",
  authors: [{ name: "Saleslift Team" }],
  icons: {
    icon: "/metalogo.png",
    apple: "/metalogo.png",
  },
  openGraph: {
    title: "Saleslift - AI that Leads Your Meetings—Not Just Logs Them",
    description:
      "Saleslift joins your Google Meet, speaks like a top sales rep, shares decks on cue, tackles objections, and books next steps—all in real time.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/metalogo.png",
        width: 1200,
        height: 630,
        alt: "Saleslift Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saleslift - AI that Leads Your Meetings—Not Just Logs Them",
    description:
      "Saleslift joins your Google Meet, speaks like a top sales rep, shares decks on cue, tackles objections, and books next steps—all in real time.",
    images: ["/metalogo.png"],
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
        <script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>
      </head>
      <body className={lexend.className}>{children}</body>
    </html>
  )
}
