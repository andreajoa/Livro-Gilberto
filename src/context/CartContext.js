"use client"
import { createContext, useState, useContext } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null)
  const [shipping, setShipping] = useState(null)  
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const addToCart = (item) => {
    setCart(prev => {
      if (!prev) return { items: [item], total: item.price }
      return {
        items: [...prev.items, item],
        total: prev.total + item.price
      }
    })
  }

  const removeFromCart = (itemId) => {
    // Lógica para remover do carrinho
  }

  const clearCart = () => {
    setCart(null)
    setShipping(null)
  }

  const updateShipping = (newShipping) => {
    setShipping(newShipping)
  }

  return (
    <CartContext.Provider value={{
      cart,
      shipping,
      isLoading,
      error,
      addToCart,
      removeFromCart,
      clearCart,
      setShipping: updateShipping
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
