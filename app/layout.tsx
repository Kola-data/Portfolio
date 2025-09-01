import type React from "react"
import type { Metadata } from "next"
import { Ubuntu } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const ubuntuSans = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-ubuntu-sans",
})

export const metadata: Metadata = {
  title: "Emmanuel Rutayisire - Full Stack Developer",
  description:
    "Professional portfolio of Emmanuel Rutayisire, Full Stack Developer specializing in business solutions and scalable software development.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${ubuntuSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
