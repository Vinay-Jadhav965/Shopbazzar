'use client'

import { useState, useEffect } from 'react'
import { Clock, Star, Heart, ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'

const FlashSale = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  })
  const { addToCart } = useCartStore()

  const flashSaleProducts = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      price: 1299,
      originalPrice: 2999,
      discount: 57,
      rating: 4.5,
      reviews: 2341,
      image: '/flash-sale-1.jpg',
      stock: 15
    },
    {
      id: '2',
      name: 'Smart Watch Series 6',
      price: 8999,
      originalPrice: 15999,
      discount: 44,
      rating: 4.3,
      reviews: 1856,
      image: '/flash-sale-2.jpg',
      stock: 8
    },
    {
      id: '3',
      name: 'Laptop Backpack',
      price: 499,
      originalPrice: 1299,
      discount: 62,
      rating: 4.6,
      reviews: 923,
      image: '/flash-sale-3.jpg',
      stock: 23
    },
    {
      id: '4',
      name: 'USB-C Hub Adapter',
      price: 799,
      originalPrice: 1999,
      discount: 60,
      rating: 4.4,
      reviews: 1567,
      image: '/flash-sale-4.jpg',
      stock: 5
    },
    {
      id: '5',
      name: 'Wireless Mouse',
      price: 399,
      originalPrice: 899,
      discount: 56,
      rating: 4.2,
      reviews: 789,
      image: '/flash-sale-5.jpg',
      stock: 31
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const totalSeconds = prev.hours * 3600 + prev.minutes * 60 + prev.seconds - 1
        
        if (totalSeconds <= 0) {
          return { hours: 23, minutes: 59, seconds: 59 }
        }
        
        return {
          hours: Math.floor(totalSeconds / 3600),
          minutes: Math.floor((totalSeconds % 3600) / 60),
          seconds: totalSeconds % 60
        }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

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
    <section className="py-12 bg-gradient-to-r from-red-50 to-orange-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <div className="flex items-center space-x-3 mb-2">
              <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                FLASH SALE
              </div>
              <Clock className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Limited Time Offers</h2>
            <p className="text-gray-600">Grab these deals before they're gone!</p>
          </div>
          
          {/* Countdown Timer */}
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="bg-gray-900 text-white px-4 py-2 rounded-lg min-w-[60px]">
                <div className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
              </div>
              <div className="text-xs text-gray-600 mt-1">Hours</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">:</div>
            <div className="text-center">
              <div className="bg-gray-900 text-white px-4 py-2 rounded-lg min-w-[60px]">
                <div className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
              </div>
              <div className="text-xs text-gray-600 mt-1">Minutes</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">:</div>
            <div className="text-center">
              <div className="bg-gray-900 text-white px-4 py-2 rounded-lg min-w-[60px]">
                <div className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
              </div>
              <div className="text-xs text-gray-600 mt-1">Seconds</div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {flashSaleProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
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
                
                {/* Discount Badge */}
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {product.discount}% OFF
                </div>
                
                {/* Stock Warning */}
                {product.stock <= 10 && (
                  <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    Only {product.stock} left
                  </div>
                )}
                
                {/* Quick Actions */}
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="p-4">
                <Link href={`/product/${product.id}`}>
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
                    {product.name}
                  </h3>
                </Link>
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviews})</span>
                </div>
                
                {/* Price */}
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
                  <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                </div>
                
                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"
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
            href="/flash-sale"
            className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
          >
            View All Flash Deals
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FlashSale
