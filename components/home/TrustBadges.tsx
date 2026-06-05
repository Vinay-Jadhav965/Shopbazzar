'use client'

import { 
  Shield, 
  Truck, 
  RefreshCw, 
  Headphones, 
  Award, 
  Users,
  CheckCircle,
  Clock
} from 'lucide-react'

const TrustBadges = () => {
  const badges = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "100% Secure",
      description: "Safe & secure transactions",
      color: "text-green-600"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Free Delivery",
      description: "On orders above ₹499",
      color: "text-blue-600"
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Easy Returns",
      description: "30-day return policy",
      color: "text-purple-600"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "24/7 Support",
      description: "Dedicated customer service",
      color: "text-orange-600"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Best Quality",
      description: "Premium products only",
      color: "text-red-600"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "1M+ Happy Customers",
      description: "Trusted by millions",
      color: "text-indigo-600"
    }
  ]

  const stats = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      value: "10M+",
      label: "Products Sold"
    },
    {
      icon: <Users className="w-6 h-6" />,
      value: "1M+",
      label: "Happy Customers"
    },
    {
      icon: <Truck className="w-6 h-6" />,
      value: "1000+",
      label: "Cities Delivered"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      value: "24/7",
      label: "Customer Support"
    }
  ]

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        {/* Trust Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className={`${badge.color} mb-3 flex justify-center group-hover:animate-bounce`}>
                {badge.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{badge.title}</h3>
              <p className="text-sm text-gray-600">{badge.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Why ShopBazzar?</h2>
            <p className="text-primary-100 text-lg">Your trusted shopping partner for quality and value</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex justify-center mb-3 text-primary-200 group-hover:text-white transition-colors">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-primary-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Additional Trust Elements */}
          <div className="mt-8 pt-8 border-t border-primary-500">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-6 h-6" />
                  <span className="font-semibold">Certified & Trusted</span>
                </div>
                <p className="text-primary-100 text-sm">
                  ISO certified, PCI DSS compliant, and GDPR ready
                </p>
              </div>
              
              <div className="flex space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">4.8★</div>
                  <div className="text-sm text-primary-100">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">98%</div>
                  <div className="text-sm text-primary-100">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Security Badges */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Secure Payment Options</h3>
          <div className="flex flex-wrap justify-center items-center space-x-6 space-y-4">
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
              <span className="text-2xl">💳</span>
              <span className="text-sm font-medium">Credit/Debit Cards</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
              <span className="text-2xl">📱</span>
              <span className="text-sm font-medium">UPI & Wallets</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
              <span className="text-2xl">🏦</span>
              <span className="text-sm font-medium">Net Banking</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
              <span className="text-2xl">💵</span>
              <span className="text-sm font-medium">Cash on Delivery</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
              <span className="text-2xl">🔄</span>
              <span className="text-sm font-medium">EMI Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustBadges
