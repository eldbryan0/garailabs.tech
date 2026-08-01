import type { Metadata, Viewport } from 'next'
import SmoothScroll from '../components/SmoothScroll'
import AudioAmbientToggle from '../components/AudioAmbientToggle'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Onyx Oracle — Judgement, Rendered',
  description: 'A restored marble statue of a hooded judge with a face carved from black diamond. Autonomous decision systems and high-frequency verdict engines.',
}

export const viewport: Viewport = {
  themeColor: '#000000',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/hero/poster.webp" />
        <link rel="preload" as="image" href="/hero/kf01.webp" />
        <link rel="preload" as="image" href="/hero/kf04.webp" />
      </head>
      <body>
        <AudioAmbientToggle />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
