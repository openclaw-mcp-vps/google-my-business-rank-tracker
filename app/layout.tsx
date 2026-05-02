import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GMB Rank Tracker — Track Local Search Rankings',
  description: 'Monitor Google My Business rankings for target keywords across multiple zip codes. Get alerts on ranking changes and grow your local presence.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f17f9509-420b-4454-81c6-2726274270a2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
