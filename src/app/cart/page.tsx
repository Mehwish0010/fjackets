"use client"
import Link from "@/components/Link"
import { useCart } from "@/context/CartContext"
import { Minus, Plus } from "lucide-react"

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, totalItems, clear } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-4">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-green-600">Congratulations!</h2>
          <p className="text-gray-700">Your order has qualified for free shipping!</p>
          <Link href="/shop" className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white py-4">
       <div className="bg-red-700 text-white text-center py-1 text-md font-medium mb-10">
        <span className="font-bold"> Prime  Sale! </span>   $30 OFF + Free Shipping, code: <span className="font-bold">WD25</span>
        </div>
      <div className="max-w-7xl mx-auto px-4 flex">
        
        {/* Sidebar */}
        <aside className="w-64 hidden lg:block border-r pr-4 mr-6">
          <div className="mb-6">
            <h2 className="font-bold text-lg mb-4">SECURITY - PRIVACY - QUALITY</h2>
            <p className="text-blue-600 font-semibold text-sm mb-2">100% SATISFACTION GUARANTEED</p>
            <p className="text-sm text-gray-600 mb-4">Letover.com respects the privacy of its valued customers. For more details please read our Privacy Policy.</p>
            <p className="text-sm text-blue-600 mb-2">CREDIT CARD SECURITY</p>
            <div className="flex gap-2 mt-2">
              <span className="border border-gray-300 rounded px-2 py-1 text-xs font-semibold text-gray-700 bg-gray-50">VISA</span>
              <span className="border border-gray-300 rounded px-2 py-1 text-xs font-semibold text-gray-700 bg-gray-50">MasterCard</span>
              <span className="border border-gray-300 rounded px-2 py-1 text-xs font-semibold text-gray-700 bg-gray-50">Discover</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          
          {/* Free shipping banner */}
          <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-4 rounded mb-6">
            <strong>Congratulations!</strong> Your order has qualified for free shipping!
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Cart Items */}
            <div className="flex-1">
              <h2 className="font-bold text-lg border-b pb-2 mb-4">Cart Items</h2>
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size || "na"}`}
                  className="flex gap-6 border-b py-8"
                >
                  <div className="w-48 h-64 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.img || "/productcard.webp"}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover border rounded-lg"
                      onError={(e) => { e.currentTarget.src = "/productcard.webp"; }}
                    />
                  </div>
                  <div className="flex-1 text-base">
                    <p className="text-blue-900 font-semibold text-xl mb-3">{item.title}</p>
                    {item.size && <p className="text-gray-500 text-lg mb-3">(Size: {item.size})</p>}
                    <p className="text-red-600 font-medium text-lg mb-4">Sale ends tonight at 11:59pm</p>
                    <div className="flex items-center gap-4 mt-4">
                      <span className="text-lg font-medium">Qty:</span>
                      <div className="flex items-center border border-gray-300 rounded">
                        <button
                          type="button"
                          onClick={() => updateQuantity(String(item.productId), item.quantity - 1, item.size)}
                          className="px-3 py-1 text-lg font-bold text-gray-600 hover:bg-gray-100"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-3 py-1 text-lg font-medium min-w-[2rem] text-center">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(String(item.productId), item.quantity + 1, item.size)}
                          className="px-3 py-1 text-lg font-bold text-gray-600 hover:bg-gray-100"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(String(item.productId), item.size)}
                        className="text-blue-600 text-lg hover:underline font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right text-lg font-semibold ">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3 border p-4 rounded text-sm">
              <h3 className="font-bold mb-4">Order Summary</h3>
              <div className="flex justify-between mb-2">
                <span>Item Price</span>
                <span>${subtotal}.00</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span className="text-green-600">FREE</span>
              </div>
              <div className="flex justify-between mb-4 font-semibold">
                <span>Total</span>
                <span>${subtotal}.00</span>
              </div>
              <Link
                href="/checkout"
                className="block bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 mb-2"
              >
                Proceed to Checkout
              </Link>
              <button
                onClick={clear}
                className="w-full bg-gray-100 py-2 rounded hover:bg-gray-200"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

