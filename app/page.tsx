import HeroSection from '@/components/home/HeroSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import ProductSection from '@/components/home/ProductSection'
import FlashSale from '@/components/home/FlashSale'
import TrustBadges from '@/components/home/TrustBadges'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ShopBazzar - Online Shopping for Electronics, Fashion, Home & More',
  description: 'ShopBazzar is your trusted online shopping destination. Discover amazing deals on electronics, fashion, home furniture, groceries and more. Fast delivery, easy returns.',
  keywords: 'online shopping, ecommerce, buy online, electronics, fashion, home furniture, grocery, deals, discounts, free delivery',
  openGraph: {
    title: 'ShopBazzar - Online Shopping Platform',
    description: 'ShopBazzar is your trusted online shopping destination for electronics, fashion, home & furniture, and more.',
    type: 'website',
    images: [
      {
        url: '/og-home.jpg',
        width: 1200,
        height: 630,
        alt: 'ShopBazzar - Online Shopping Platform',
      },
    ],
  },
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <CategoryGrid />
      <FlashSale />
      <ProductSection 
        title="Trending Products" 
        subtitle="Discover what's hot right now"
        category="trending"
      />
      <ProductSection 
        title="Best Sellers" 
        subtitle="Our most popular products"
        category="bestsellers"
      />
      <ProductSection 
        title="Recommended for You" 
        subtitle="Personalized recommendations based on your preferences"
        category="recommended"
      />
      <TrustBadges />
    </main>
  )
}
