import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Balasaran V - AI & ML Developer',
  description: 'Premium portfolio of Balasaran V, an AI & ML developer exploring Java, Python, and intelligent solutions. Discover projects, skills, and achievements.',
  generator: 'v0.app',
  keywords: ['AI', 'ML', 'Java', 'Python', 'React', 'Developer', 'Portfolio'],
  authors: [{ name: 'Balasaran V' }],
  creator: 'Balasaran V',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://balasaran-portfolio.vercel.app',
    siteName: 'Balasaran V Portfolio',
    title: 'Balasaran V - AI & ML Developer',
    description: 'Premium portfolio showcasing AI/ML projects, Java expertise, and practical software solutions.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Balasaran V Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Balasaran V - AI & ML Developer',
    description: 'Premium portfolio of a skilled AI & ML Developer',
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
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Balasaran V',
              url: 'https://balasaran-portfolio.vercel.app',
              jobTitle: 'AI & ML Developer',
              email: 'balasaranmernstack@gmail.com',
              location: {
                '@type': 'Place',
                address: 'Salem, Tamil Nadu, India',
              },
              sameAs: [
                'https://github.com/Bala-saran',
                'https://www.linkedin.com/in/balasaran-v-380523309',
              ],
              skills: [
                'AI',
                'Machine Learning',
                'Java',
                'Python',
                'JavaScript',
                'React',
                'Node.js',
                'MongoDB',
                'Firebase',
                'SQL',
                'Backend Development',
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased font-sans bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
