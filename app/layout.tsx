import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Clayr - AI-Powered Workflow Platform',
  description: 'AI-powered workflow and data management platform',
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
