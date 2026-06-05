'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, User, Menu, X, ChevronDown, Heart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const { cartItems } = useCartStore()
  const { user } = useAuthStore()

  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const categories = [
    { name: 'Electronics', href: '/category/electronics' },
    { name: 'Fashion', href: '/category/fashion' },
    { name: 'Home & Furniture', href: '/category/home-furniture' },
    { name: 'Grocery', href: '/category/grocery' },
    { name: 'Mobiles', href: '/category/mobiles' },
    { name: 'Appliances', href: '/category/appliances' },
    { name: 'Travel', href: '/category/travel' },
    { name: 'Beauty', href: '/category/beauty' },
  ]

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        {/* Top Bar */}
        <div className="bg-primary-600 text-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-8 text-sm">
              <div className="flex items-center space-x-4">
                <span>Free Delivery on orders above ₹499</span>
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/help" className="hover:text-primary-200 transition-colors">
                  Help Center
                </Link>
                <Link href="/sell" className="hover:text-primary-200 transition-colors">
                  Become a Seller
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900">ShopBazzar</span>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands and more..."
                  className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <button className="absolute right-0 top-0 h-full px-4 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Navigation Icons */}
            <div className="flex items-center space-x-6">
              {/* Login */}
              <Link href="/account" className="hidden md:flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">
                  {user ? user.name : 'Login'}
                </span>
              </Link>

              {/* Wishlist */}
              <Link href="/wishlist" className="hidden md:flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">Wishlist</span>
              </Link>

              {/* Cart */}
              <Link href="/cart" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="text-sm font-medium hidden md:inline">Cart</span>
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden text-gray-700 hover:text-primary-600 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Categories Bar */}
          <div className="hidden lg:flex items-center space-x-8 py-3 border-t border-gray-200">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors flex items-center space-x-1"
              >
                <span>{category.name}</span>
                <ChevronDown className="w-3 h-3" />
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Search */}
        {isSearchOpen && (
          <div className="lg:hidden border-t border-gray-200 p-4">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                autoFocus
              />
              <button className="absolute right-2 top-2 text-gray-500">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col space-y-4">
                <Link href="/account" className="flex items-center space-x-2 text-gray-700 hover:text-primary-600">
                  <User className="w-5 h-5" />
                  <span>{user ? user.name : 'Login'}</span>
                </Link>
                <Link href="/wishlist" className="flex items-center space-x-2 text-gray-700 hover:text-primary-600">
                  <Heart className="w-5 h-5" />
                  <span>Wishlist</span>
                </Link>
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600"
                >
                  <Search className="w-5 h-5" />
                  <span>Search</span>
                </button>
                <div className="border-t pt-4">
                  <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
                  <div className="flex flex-col space-y-2">
                    {categories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        className="text-gray-700 hover:text-primary-600 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default Header
