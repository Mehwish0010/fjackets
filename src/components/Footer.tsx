"use client";

import Link from "next/link";

export default function Footer() {
  const handleSubscribe = () => {
    alert("Thank you for subscribing! You'll receive our latest updates.");
  };

  return (
    <div className="min-h-16 bg-blue-950 text-white font-sans">
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Letover</h1>
          <div className="flex text-yellow-400 my-2">
            {[...Array(5)].map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
        </header>

        {/* Payment Methods */}
        <section className="mb-8">
          <h2 className="font-bold mb-4">PAYMENT METHODS WE ACCEPT</h2>
          <div className="flex space-x-4">
            <span className="font-semibold">PayPal</span>
            <span className="font-semibold">VISA</span>
          </div>
        </section>

        {/* Navigation */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-2 text-red-700">FOR MEN</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/shop?categorySlug=men" className="hover:underline text-gray-300 hover:text-white">
                  Shop All Men
                </Link>
              </li>
              <li>
                <Link href="/shop?categorySlug=men&subcategorySlug=leather-jackets" className="hover:underline text-gray-300 hover:text-white">
                  Leather Jackets
                </Link>
              </li>
              <li>
                <Link href="/shop?categorySlug=men&subcategorySlug=coats" className="hover:underline text-gray-300 hover:text-white">
                  Coats
                </Link>
              </li>
              <li>
                <Link href="/shop?categorySlug=men&subcategorySlug=blazers" className="hover:underline text-gray-300 hover:text-white">
                  Blazers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-red-700">FOR WOMEN</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/shop?categorySlug=women" className="hover:underline text-gray-300 hover:text-white">
                  Shop All Women
                </Link>
              </li>
              <li>
                <Link href="/shop?categorySlug=women&subcategorySlug=leather-jackets" className="hover:underline text-gray-300 hover:text-white">
                  Leather Jackets
                </Link>
              </li>
              <li>
                <Link href="/shop?categorySlug=women&subcategorySlug=coats" className="hover:underline text-gray-300 hover:text-white">
                  Coats
                </Link>
              </li>
              <li>
                <Link href="/shop?categorySlug=women&subcategorySlug=blazers" className="hover:underline text-gray-300 hover:text-white">
                  Blazers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-red-700">CARE & MAINTENANCE</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/care_and_tips" className="hover:underline text-gray-300 hover:text-white">
                  Care & Tips
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-red-700">ABOUT US</h3>
            <p className="text-gray-300 text-sm">
              Letover is your destination for premium leather jackets and outerwear. We craft quality pieces for men and women with a focus on style, durability, and comfort.
            </p>
          </div>
        </section>

        {/* Customer Care */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-2">CUSTOMER CARE</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/shop" className="hover:underline text-gray-300 hover:text-white">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/new_arrivals" className="hover:underline text-gray-300 hover:text-white">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/best-seller" className="hover:underline text-gray-300 hover:text-white">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link href="/sale" className="hover:underline text-gray-300 hover:text-white">
                  Sale
                </Link>
              </li>
              <li>
                <Link href="/care_and_tips" className="hover:underline text-gray-300 hover:text-white">
                  Care & Tips
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:underline text-gray-300 hover:text-white">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Need Assistance */}
          <div>
            <h3 className="font-bold mb-2">NEED ASSISTANCE?</h3>
            <ul className="space-y-1">
              <li>
                <a href="https://wa.me/923091287697" target="_blank" rel="noopener noreferrer" className="hover:underline text-gray-300 hover:text-white">
                  Chat with us on WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:support@letover.com" className="hover:underline text-gray-300 hover:text-white">
                  support@letover.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold mb-2">LET&apos;S STAY IN TOUCH</h3>
            <p className="mb-2">Be the first to know about new products, promos, & exclusive sales.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="border border-gray-300 bg-white text-black px-3 py-2 flex-grow"
              />
              <button
                onClick={handleSubscribe}
                className="bg-black text-white px-4 py-2 ml-2 hover:bg-gray-800 transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-4">
          <p className="text-sm">All prices are in USD. Copyright 2025 Letover. Sitemap</p>
        </footer>
      </main>
    </div>
  );
}
