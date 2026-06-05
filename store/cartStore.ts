import { create } from 'zustand'

export interface CartItem {
  id: string
  name: string
  price: number
  originalPrice: number
  image: string
  quantity: number
  size?: string
  color?: string
}

interface CartStore {
  cartItems: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  cartItems: [],
  
  addToCart: (item) => {
    const { cartItems } = get()
    const existingItem = cartItems.find(cartItem => 
      cartItem.id === item.id && 
      cartItem.size === item.size && 
      cartItem.color === item.color
    )
    
    if (existingItem) {
      set({
        cartItems: cartItems.map(cartItem =>
          cartItem.id === item.id && 
          cartItem.size === item.size && 
          cartItem.color === item.color
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
            : cartItem
        )
      })
    } else {
      set({ cartItems: [...cartItems, item] })
    }
  },
  
  removeFromCart: (id) => {
    set({ cartItems: get().cartItems.filter(item => item.id !== id) })
  },
  
  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(id)
    } else {
      set({
        cartItems: get().cartItems.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      })
    }
  },
  
  clearCart: () => {
    set({ cartItems: [] })
  },
  
  getCartTotal: () => {
    return get().cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  },
  
  getCartCount: () => {
    return get().cartItems.reduce((total, item) => total + item.quantity, 0)
  }
}))
