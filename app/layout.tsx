import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Cairo } from 'next/font/google'
import './globals.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Haneen El-Sherbeny — Senior Graphic Designer | Portfolio 2026',
  description:
    'Portfolio of Haneen El-Sherbeny (حنين الشربيني), a senior graphic designer specialized in social media and digital content creation — campaigns, brand identity and motion that pair creativity with marketing strategy.',
  keywords: [
    'Haneen El-Sherbeny',
    'حنين الشربيني',
    'graphic designer',
    'social media design',
    'digital content creation',
    'brand identity',
    'portfolio 2026',
  ],
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'Haneen El-Sherbeny — Senior Graphic Designer | Portfolio 2026',
    description:
      'Social media and digital content design that combines creativity with marketing strategy.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Haneen El-Sherbeny — Senior Graphic Designer | Portfolio 2026',
    description:
      'Social media and digital content design that combines creativity with marketing strategy.',
  },
}

export const viewport: Viewport = {
  themeColor: '#05030c',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${cairo.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
