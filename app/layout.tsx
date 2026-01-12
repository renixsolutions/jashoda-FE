import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jashoda Jewellers',
  description: 'Jashoda Jewellers - Premium Jewelry Collection',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

