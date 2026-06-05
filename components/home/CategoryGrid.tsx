'use client'

import Link from 'next/link'
import { 
  Smartphone, 
  Shirt, 
  Home, 
  ShoppingCart, 
  Laptop, 
  Watch, 
  Book, 
  Gamepad2,
  Sofa,
  Baby,
  Heart,
  Dumbbell
} from 'lucide-react'

const CategoryGrid = () => {
  const categories = [
    {
      name: 'Electronics',
      icon: <Smartphone className="w-8 h-8" />,
      color: 'bg-blue-100 text-blue-600',
      href: '/category/electronics',
      image: '/category-electronics.jpg'
    },
    {
      name: 'Fashion',
      icon: <Shirt className="w-8 h-8" />,
      color: 'bg-pink-100 text-pink-600',
      href: '/category/fashion',
      image: '/category-fashion.jpg'
    },
    {
      name: 'Home & Furniture',
      icon: <Home className="w-8 h-8" />,
      color: 'bg-green-100 text-green-600',
      href: '/category/home-furniture',
      image: '/category-home.jpg'
    },
    {
      name: 'Grocery',
      icon: <ShoppingCart className="w-8 h-8" />,
      color: 'bg-orange-100 text-orange-600',
      href: '/category/grocery',
      image: '/category-grocery.jpg'
    },
    {
      name: 'Mobiles',
      icon: <Smartphone className="w-8 h-8" />,
      color: 'bg-purple-100 text-purple-600',
      href: '/category/mobiles',
      image: '/category-mobiles.jpg'
    },
    {
      name: 'Laptops',
      icon: <Laptop className="w-8 h-8" />,
      color: 'bg-indigo-100 text-indigo-600',
      href: '/category/laptops',
      image: '/category-laptops.jpg'
    },
    {
      name: 'Watches',
      icon: <Watch className="w-8 h-8" />,
      color: 'bg-yellow-100 text-yellow-600',
      href: '/category/watches',
      image: '/category-watches.jpg'
    },
    {
      name: 'Books',
      icon: <Book className="w-8 h-8" />,
      color: 'bg-red-100 text-red-600',
      href: '/category/books',
      image: '/category-books.jpg'
    },
    {
      name: 'Gaming',
      icon: <Gamepad2 className="w-8 h-8" />,
      color: 'bg-gray-100 text-gray-600',
      href: '/category/gaming',
      image: '/category-gaming.jpg'
    },
    {
      name: 'Furniture',
      icon: <Sofa className="w-8 h-8" />,
      color: 'bg-teal-100 text-teal-600',
      href: '/category/furniture',
      image: '/category-furniture.jpg'
    },
    {
      name: 'Baby & Kids',
      icon: <Baby className="w-8 h-8" />,
      color: 'bg-rose-100 text-rose-600',
      href: '/category/baby-kids',
      image: '/category-baby.jpg'
    },
    {
      name: 'Beauty & Health',
      icon: <Heart className="w-8 h-8" />,
      color: 'bg-pink-100 text-pink-600',
      href: '/category/beauty-health',
      image: '/category-beauty.jpg'
    },
    {
      name: 'Sports & Fitness',
      icon: <Dumbbell className="w-8 h-8" />,
      color: 'bg-emerald-100 text-emerald-600',
      href: '/category/sports-fitness',
      image: '/category-sports.jpg'
    }
  ]

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-gray-600 text-lg">Explore our wide range of products</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative overflow-hidden rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 p-6 flex flex-col items-center justify-center group-hover:bg-gradient-to-br group-hover:from-primary-50 group-hover:to-primary-100 transition-all duration-300">
                <div className={`${category.color} p-3 rounded-full mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-sm font-medium text-gray-900 text-center group-hover:text-primary-600 transition-colors">
                  {category.name}
                </h3>
              </div>
              
              {/* Optional: Add image overlay on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `https://picsum.photos/seed/${category.name}/200/200.jpg`
                  }}
                />
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center mt-8">
          <Link
            href="/categories"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CategoryGrid
