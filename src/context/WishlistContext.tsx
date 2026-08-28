'use client'
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export type WishlistItem = {
  productId: string
  title: string
  price: number
  img: string
  slug: string
}

type WishlistContextValue = {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  toggleItem: (item: WishlistItem) => void
  totalItems: number
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined)

const STORAGE_KEY = 'wishlist:v1'

function persist(items: WishlistItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {}
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([])

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setItems(parsed)
      }
    } catch {}
  }, [])

  const addItem = useCallback((item: WishlistItem) => {
    setItems(prev => {
      if (prev.some(i => i.productId === item.productId)) return prev
      const next = [...prev, item]
      persist(next)
      return next
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems(prev => {
      const next = prev.filter(i => i.productId !== productId)
      persist(next)
      return next
    })
  }, [])

  const isInWishlist = useCallback((productId: string) => {
    return items.some(i => i.productId === productId)
  }, [items])

  const toggleItem = useCallback((item: WishlistItem) => {
    setItems(prev => {
      let next: WishlistItem[]
      if (prev.some(i => i.productId === item.productId)) {
        next = prev.filter(i => i.productId !== item.productId)
      } else {
        next = [...prev, item]
      }
      persist(next)
      return next
    })
  }, [])

  const totalItems = useMemo(() => items.length, [items])

  const value = useMemo<WishlistContextValue>(
    () => ({ items, addItem, removeItem, isInWishlist, toggleItem, totalItems }),
    [items, addItem, removeItem, isInWishlist, toggleItem, totalItems]
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
