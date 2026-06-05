'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star, Shield, Truck, RefreshCw } from 'lucide-react'
import Link from 'next/link'

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      id: 1,
      title: "Big Billion Days",
      subtitle: "Up to 80% OFF on Electronics",
      description: "Grab the best deals on smartphones, laptops, TVs and more",
      image: "/hero-1.jpg",
      cta: "Shop Now",
      ctaLink: "/category/electronics",
      bgColor: "bg-gradient-to-r from-blue-600 to-purple-600"
    },
    {
      id: 2,
      title: "Fashion Fiesta",
      subtitle: "Minimum 50% OFF",
      description: "Trendy clothes, shoes, and accessories for everyone",
      image: "/hero-2.jpg",
      cta: "Explore Fashion",
      ctaLink: "/category/fashion",
      bgColor: "bg-gradient-to-r from-pink-500 to-orange-500"
    },
    {
      id: 3,
      title: "Home Makeover",
      subtitle: "Up to 70% OFF",
      description: "Transform your living space with furniture and decor",
      image: "/hero-3.jpg",
      cta: "Shop Home",
      ctaLink: "/category/home-furniture",
      bgColor: "bg-gradient-to-r from-green-600 to-teal-600"
    },
    {
      id: 4,
      title: "Grocery Essentials",
      subtitle: "Daily Needs at Best Prices",
      description: "Fresh vegetables, fruits, and household items delivered",
      image: "/hero-4.jpg",
      cta: "Order Now",
      ctaLink: "/category/grocery",
      bgColor: "bg-gradient-to-r from-yellow-500 to-red-500"
    }
  ]

  const features = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Free Delivery",
      description: "On orders above ₹499"
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Easy Returns",
      description: "30-day return policy"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure Payment",
      description: "100% secure transactions"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="relative">
      {/* Hero Slider */}
      <div className="relative h-96 md:h-[500px] lg:h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className={`h-full ${slide.bgColor}`}>
              <div className="container mx-auto px-4 h-full flex items-center">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="text-white space-y-6 animate-fade-in">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                      {slide.title}
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-semibold">
                      {slide.subtitle}
                    </h2>
                    <p className="text-lg md:text-xl opacity-90">
                      {slide.description}
                    </p>
                    <Link
                      href={slide.ctaLink}
                      className="inline-flex items-center bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105 transition-transform"
                    >
                      {slide.cta}
                    </Link>
                  </div>
                  <div className="hidden md:block">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-auto rounded-lg shadow-2xl"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = `https://picsum.photos/seed/${slide.id}/600/400.jpg`
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Features Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="text-primary-600">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
