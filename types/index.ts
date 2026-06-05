// Global type definitions for ShopBazzar eCommerce platform

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDescription: string
  sku: string
  brandId?: string
  categoryId: string
  price: number
  originalPrice?: number
  weight?: number
  dimensions?: string
  stockQuantity: number
  images: ProductImage[]
  specifications?: Record<string, any>
  rating: number
  reviewCount: number
  status: 'active' | 'inactive' | 'draft'
  featured: boolean
  isDigital: boolean
  createdAt: string
  updatedAt: string
  category?: Category
  brand?: Brand
  variants?: ProductVariant[]
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  position: number
}

export interface ProductVariant {
  id: string
  productId: string
  sku: string
  name: string
  price: number
  originalPrice?: number
  stockQuantity: number
  imageUrl?: string
  attributes: Record<string, string>
  position: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  imageUrl?: string
  parentId?: string
  sortOrder: number
  isActive: boolean
  children?: Category[]
}

export interface Brand {
  id: string
  name: string
  slug: string
  description?: string
  logoUrl?: string
  websiteUrl?: string
  isActive: boolean
}

export interface ProductReview {
  id: string
  productId: string
  userId: string
  rating: number
  title?: string
  review: string
  images?: string[]
  isVerifiedPurchase: boolean
  isApproved: boolean
  helpfulCount: number
  createdAt: string
  updatedAt: string
  user?: {
    id: string
    name: string
    avatar?: string
  }
}

export interface CartItem {
  id: string
  name: string
  price: number
  originalPrice: number
  image: string
  quantity: number
  size?: string
  color?: string
  productId: string
  variantId?: string
}

export interface Order {
  id: string
  orderNumber: string
  userId?: string
  guestEmail?: string
  status: OrderStatus
  currency: string
  subtotal: number
  taxAmount: number
  shippingAmount: number
  discountAmount: number
  totalAmount: number
  paymentMethod: string
  paymentStatus: PaymentStatus
  paymentId?: string
  billingAddress: Address
  shippingAddress: Address
  notes?: string
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface OrderItem {
  id: string
  productId: string
  variantId?: string
  productName: string
  productSku: string
  quantity: number
  price: number
  totalPrice: number
  productImage?: string
}

export interface Address {
  name: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  emailVerified: boolean
  phoneVerified: boolean
  createdAt: string
  lastLogin?: string
  status: 'active' | 'inactive' | 'suspended'
}

export interface Coupon {
  id: string
  code: string
  name: string
  description?: string
  discountType: 'fixed' | 'percentage'
  discountValue: number
  minimumAmount: number
  maximumDiscount?: number
  usageLimit?: number
  usageCount: number
  userUsageLimit: number
  applicableProducts?: string[]
  applicableCategories?: string[]
  startsAt?: string
  expiresAt?: string
  isActive: boolean
}

export interface SearchFilters {
  query?: string
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  sortBy?: 'price_asc' | 'price_desc' | 'popularity' | 'newest' | 'rating'
  page?: number
  limit?: number
}

export interface SearchResult {
  products: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
  facets: {
    categories: { id: string; name: string; count: number }[]
    brands: { id: string; name: string; count: number }[]
    priceRanges: { min: number; max: number; count: number }[]
    ratings: { rating: number; count: number }[]
  }
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}
