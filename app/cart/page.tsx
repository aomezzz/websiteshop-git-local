'use client'

import { useContext } from 'react'
import Link from 'next/link'
import { CartContext } from '../../contexts/CartContext'

export default function Cart() {
  const { cart, removeFromCart, getTotal } = useContext(CartContext)

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty. <Link href="/products" className="text-blue-600 hover:underline">Continue shopping</Link></p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover mr-4" />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p>${item.price} x {item.quantity}</p>
                  </div>
                </div>
                <div>
                  <p className="font-semibold">${item.price * item.quantity}</p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-800 mt-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-between items-center">
            <p className="text-xl font-semibold">Total: ${getTotal()}</p>
            <Link href="/checkout" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  )
}