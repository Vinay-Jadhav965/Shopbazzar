'use client'

import { useState } from 'react'
import { Star, Heart, ShoppingCart, Eye } from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'

interface ProductSectionProps {
  title: string
  subtitle: string
  category: string
}

const ProductSection = ({ title, subtitle, category }: ProductSectionProps) => {
  const { addToCart } = useCartStore()
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)

  // Sample products data - in real app, this would come from API
  const products = [
    {
      id: `${category}-1`,
      name: 'Premium Wireless Headphones with Noise Cancellation',
      price: 2499,
      originalPrice: 3999,
      discount: 38,
      rating: 4.5,
      reviews: 1234,
      image: `/product-${category}-1.jpg`,
      badge: category === 'trending' ? 'Trending' : category === 'bestsellers' ? 'Bestseller' : null
    },
    {
      id: `${category}-2`,
      name: 'Smart Fitness Watch with Heart Rate Monitor',
      price: 3999,
      originalPrice: 5999,
      discount: 33,
      rating: 4.3,
      reviews: 892,
      image: `/product-${category}-2.jpg`,
      badge: category === 'trending' ? 'Hot' : null
    },
    {
      id: `${category}-3`,
      name: 'Ultra-Thin Laptop Backpack',
      price: 899,
      originalPrice: 1499,
      discount: 40,
      rating: 4.6,
      reviews: 567,
      image: `/product-${category}-3.jpg`,
      badge: null
    },
    {
      id: `${category}-4`,
      name: 'Wireless Charging Pad for Smartphones',
      price: 599,
      originalPrice: 999,
      discount: 40,
      rating: 4.2,
      reviews: 445,
      image: `/product-${category}-4.jpg`,
      badge: null
    },
    {
      id: `${category}-5`,
      name: 'Bluetooth Portable Speaker',
      price: 1299,
      originalPrice: 1999,
      discount: 35,
      rating: 4.4,
      reviews: 778,
      image: `/product-${category}-5.jpg`,
      badge: category === 'bestsellers' ? 'Popular' : null
    },
    {
      id: `${category}-6`,
      name: 'USB-C Multi-Port Hub',
      price: 799,
      originalPrice: 1299,
      discount: 38,
      rating: 4.1,
      reviews: 234,
      image: `/product-${category}-6.jpg`,
      badge: null
    }
  ]

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      quantity: 1
    })
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-600 text-lg">{subtitle}</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `https://picsum.photos/seed/${product.id}/300/300.jpg`
                  }}
                />
                
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-2 left-2 bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {product.badge}
                  </div>
                )}
                
                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {product.discount}% OFF
                  </div>
                )}
                
                {/* Quick Actions - Show on hover */}
                <div className={`absolute bottom-2 left-2 right-2 flex justify-center space-x-2 transition-opacity duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition-colors"
                    title="Add to Cart"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                  <button
                    className="bg-gray-600 text-white p-2 rounded-full hover:bg-gray-700 transition-colors"
                    title="Quick View"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                    title="Add to Wishlist"
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="p-4">
                <Link href={`/product/${product.id}`}>
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors text-sm">
                    {product.name}
                  </h3>
                </Link>
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-600">({product.reviews})</span>
                </div>
                
                {/* Price */}
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                  )}
                </div>
                
                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium text-sm"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Link
            href={`/category/${category}`}
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            View All {title}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProductSection
