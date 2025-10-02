import './globals.css'
import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'bruteforcing',
  description: 'Minimal bruteforcing starter with Next.js, TailwindCSS and DaisyUI'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
  <html lang="en" data-theme="cupcake">
      <body className="min-h-screen font-sans bg-base-200 text-base-content">
        {children}
      </body>
    </html>
  )
}
