import './globals.css'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'ShopBazzar - Online Shopping Platform',
  description: 'ShopBazzar is your trusted online shopping destination for electronics, fashion, home & furniture, and more. Enjoy great deals, fast delivery, and easy returns.',
  keywords: 'online shopping, ecommerce, buy online, electronics, fashion, home furniture, deals, discounts',
  authors: [{ name: 'ShopBazzar' }],
  openGraph: {
    title: 'ShopBazzar - Online Shopping Platform',
    description: 'ShopBazzar is your trusted online shopping destination for electronics, fashion, home & furniture, and more.',
    type: 'website',
    url: 'https://shopbazzar.com',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ShopBazzar - Online Shopping Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShopBazzar - Online Shopping Platform',
    description: 'ShopBazzar is your trusted online shopping destination for electronics, fashion, home & furniture, and more.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://shopbazzar.com" />
      </head>
      <body className={`${inter.className} bg-gray-50`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  )
}
