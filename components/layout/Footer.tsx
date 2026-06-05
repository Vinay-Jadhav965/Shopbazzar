import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const footerSections = [
    {
      title: 'About',
      links: [
        { name: 'Contact Us', href: '/contact' },
        { name: 'About Us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
      ]
    },
    {
      title: 'Help',
      links: [
        { name: 'Payments', href: '/help/payments' },
        { name: 'Shipping', href: '/help/shipping' },
        { name: 'Cancellation & Returns', href: '/help/returns' },
        { name: 'FAQ', href: '/help/faq' },
      ]
    },
    {
      title: 'Policy',
      links: [
        { name: 'Return Policy', href: '/policy/returns' },
        { name: 'Terms Of Use', href: '/policy/terms' },
        { name: 'Security', href: '/policy/security' },
        { name: 'Privacy', href: '/policy/privacy' },
      ]
    },
    {
      title: 'Social',
      links: [
        { name: 'Facebook', href: 'https://facebook.com/shopbazzar' },
        { name: 'Twitter', href: 'https://twitter.com/shopbazzar' },
        { name: 'YouTube', href: 'https://youtube.com/shopbazzar' },
      ]
    },
  ]

  const paymentMethods = [
    { name: 'Visa', icon: '💳' },
    { name: 'Mastercard', icon: '💳' },
    { name: 'UPI', icon: '📱' },
    { name: 'Paytm', icon: '💰' },
    { name: 'COD', icon: '💵' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-primary-600 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Get Exclusive Offers</h3>
              <p className="text-primary-100">Subscribe to our newsletter and stay updated</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-300"
              />
              <button className="bg-white text-primary-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <span className="text-2xl font-bold">ShopBazzar</span>
            </div>
            <p className="text-gray-400 mb-6">
              Your trusted online shopping destination for electronics, fashion, home & furniture, and more. 
              Enjoy great deals, fast delivery, and easy returns.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5" />
                <span>support@shopbazzar.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5" />
                <span>1800-123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>Mumbai, India</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-4 mt-6">
              <a href="https://facebook.com/shopbazzar" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="https://twitter.com/shopbazzar" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="https://instagram.com/shopbazzar" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://youtube.com/shopbazzar" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-semibold mb-2">Payment Methods</h4>
              <div className="flex space-x-4">
                {paymentMethods.map((method) => (
                  <div key={method.name} className="flex items-center space-x-2 bg-gray-800 px-3 py-2 rounded-lg">
                    <span className="text-lg">{method.icon}</span>
                    <span className="text-sm text-gray-400">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* App Download */}
            <div className="text-center md:text-right">
              <h4 className="text-lg font-semibold mb-2">Download Our App</h4>
              <div className="flex space-x-4">
                <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">📱</span>
                    <div className="text-left">
                      <div className="text-xs text-gray-400">Download on the</div>
                      <div className="text-sm font-medium">App Store</div>
                    </div>
                  </div>
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">🤖</span>
                    <div className="text-left">
                      <div className="text-xs text-gray-400">Get it on</div>
                      <div className="text-sm font-medium">Google Play</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-black py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} ShopBazzar. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/policy/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/policy/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
