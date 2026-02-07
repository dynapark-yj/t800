import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import './globals.css'

const sfPro = Inter({
  subsets: ['latin'],
  variable: '--font-sf-pro',
  display: 'swap',
})

const newYork = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-new-york',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Franklin Digital',
  description: 'A premium time management app inspired by the Franklin Planner',
}

export const viewport: Viewport = {
  themeColor: '#F5F5F7',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sfPro.variable} ${newYork.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
