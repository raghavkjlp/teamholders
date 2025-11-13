import type React from "react"
import type { Metadata } from "next"
import { Inter, Libre_Baskerville, Fira_Code } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "./providers"
import "./globals.css"

const interFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const baskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
})

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "MediMind - Pharmacy Management",
  description: "Smart pharmacy management platform for inventory, forecasting, and supplier operations",
  themeColor: "#8b5cf6",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${interFont.className} ${baskerville.variable} ${firaCode.variable} font-sans antialiased`}>
        <AuthProvider>{children}</AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
