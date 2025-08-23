import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Shubham Pareta - Full Stack Developer Portfolio",
  description:
    "Professional portfolio of Shubham Pareta, a Full Stack MEAN Developer with 2 years of experience in Angular, Node.js, MongoDB, and modern web technologies.",
  keywords: "Full Stack Developer, MEAN Stack, Angular, Node.js, MongoDB, JavaScript, Portfolio, Web Development",
  authors: [{ name: "Shubham Pareta" }],
  openGraph: {
    title: "Shubham Pareta - Full Stack Developer Portfolio",
    description: "Professional portfolio showcasing 2 years of full-stack MEAN development experience",
    type: "website",
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
