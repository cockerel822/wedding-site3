import type { Metadata, Viewport } from 'next'
import { Inter, Cormorant_Garamond, Great_Vibes } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin", "cyrillic"],
  variable: '--font-inter'
});

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin", "cyrillic"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant'
});

const greatVibes = Great_Vibes({ 
  subsets: ["latin"],
  weight: '400',
  variable: '--font-great-vibes'
});

export const metadata: Metadata = {
  title: 'Андрей & Дарья | Свадебное приглашение | 22 августа 2026',
  description: 'Мы рады пригласить вас на наше торжество! Будем счастливы разделить с вами один из самых важных дней нашей жизни.',
  generator: 'v0.app',
  openGraph: {
    title: 'Андрей & Дарья | 22 августа 2026',
    description: 'Приглашение на свадьбу',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#c9a06c',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="bg-background scroll-smooth">
      <body className={`${inter.variable} ${cormorant.variable} ${greatVibes.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
