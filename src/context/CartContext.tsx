'use client'
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export type CartItem = {
  productId: string
  title: string
  price: number
  img: string
  quantity: number
  size?: string
}

type CartContextValue = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  removeItem: (productId: string, size?: string) => void
  updateQuantity: (productId: string, quantity: number, size?: string) => void
  clear: () => void
  totalItems: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

const STORAGE_KEY = 'cart:v1'

function persist(items: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {}
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Load from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setItems(parsed)
      }
    } catch {}
  }, [])

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    setItems(prev => {
      const index = prev.findIndex(i => i.productId === item.productId && i.size === item.size)
      let next: CartItem[]
      if (index !== -1) {
        next = [...prev]
        next[index] = { ...next[index], quantity: next[index].quantity + quantity }
      } else {
        next = [...prev, { ...item, quantity }]
      }
      persist(next)
      return next
    })
  }, [])

  const removeItem = useCallback((productId: string, size?: string) => {
    setItems(prev => {
      const next = prev.filter(i => !(i.productId === productId && i.size === size))
      persist(next)
      return next
    })
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number, size?: string) => {
    setItems(prev => {
      const next = prev.map(i =>
        i.productId === productId && i.size === size
          ? { ...i, quantity: Math.max(1, quantity) }
          : i
      )
      persist(next)
      return next
    })
  }, [])

  const clear = useCallback(() => {
    setItems([])
    persist([])
  }, [])

  const totalItems = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])
  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items])

  const value = useMemo<CartContextValue>(
    () => ({ items, addItem, removeItem, updateQuantity, clear, totalItems, subtotal }),
    [items, addItem, removeItem, updateQuantity, clear, totalItems, subtotal]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
