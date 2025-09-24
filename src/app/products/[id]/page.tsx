"use client";
// app/men/[id]/page.tsx
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById, products } from "@/data/products";
import { useState, useEffect } from "react";
import { Heart, Star, Minus, Plus, ChevronDown, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

interface Product {
  img: string
  title: string
}

interface ProductThumbnailsProps {
  product: Product
  onSelect?: (index: number) => void
  activeIndex?: number
}

const ProductThumbnails = ({ product, onSelect, activeIndex = 0 }: ProductThumbnailsProps) => {
  const thumbnails = [
    {
      position: "center",
      alt: "Front View",
      transform: "scale(1.05)",
    },
    {
      position: "80% 50%",
      alt: "Left Angle",
      transform: "scale(1.15) rotate(-6deg)",
    },
    {
      position: "20% 50%",
      alt: "Right Angle",
      transform: "scale(1.1) rotate(5deg)",
    },
    {
      position: "50% 20%",
      alt: "Top Angle",
      transform: "scale(1.2)",
    },
    {
      position: "50% 80%",
      alt: "Bottom Angle",
      transform: "scale(1.05) rotate(-4deg)",
    },
    {
      position: "60% 60%",
      alt: "Detail Angle",
      transform: "scale(1.18) rotate(8deg)",
    },
  ]
}
export default function ProductDescriptionPage({
  params,
}: {
  params: { id: string };
}) {
  const product = getProductById(Number(params.id));
  const saleEndDate = new Date("2025-08-20T23:59:59"); // Example sale end date

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const { addItem, items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const distance = saleEndDate.getTime() - now;
      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!product) return notFound();

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Top red banner */}
      <div className="bg-gray-100 text-center py-2 font-semibold text-sm">
        Free Shipping + Free Return & Exchange
      </div>

      {/* Promotional Banner */}
      <div className="bg-red-700 text-white text-center py-1 text-md font-medium">
        <span className="font-bold">Prime Sale!</span> $30 OFF + Free Shipping,
        code: <span className="font-bold">PRIME30</span>
      </div>

      {/* Header - Simplified for product page */}
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 py-5">
        <div className="max-w-8xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image src="/fjackets-d-logo.webp" alt="F Jackets Logo" width={120} height={60} />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-md ml-10 font-semibold">
            <Link href="/sale" className="hover:text-gray-900 text-gray-600">Sale</Link>
            <div className="relative group">
              <button className="hover:text-gray-900 text-gray-600 flex items-center">
                Men <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <ul className="absolute left-0 mt-2 w-56 bg-white border shadow-lg rounded-md z-50 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity">
                <li>
                  <Link href="/men/mens-black-leather-jackets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Black Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/men/mens-brown-leather-jackets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Brown Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/men/mens-hooded-leather-jackets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Hooded Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/men/mens-biker-style-leather-jackets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Biker Style Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/men/mens-bomber-leather-jackets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Bomber Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/men/mens-leather-blazers" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Leather Blazers</Link>
                </li>
                <li>
                  <Link href="/men/mens-leather-coat" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Leather Coat</Link>
                </li>
                <li>
                  <Link href="/men/mens-shearling-leather-coat" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Shearling Leather Coat</Link>
                </li>
                <li>
                  <Link href="/men/mens-suede-jackets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Suede Jackets</Link>
                </li>
                <li>
                  <Link href="/men/mens-tall-leather-jackets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mens Tall Leather Jackets</Link>
                </li>
              </ul>
            </div>
            <div className="relative group">
              <button className="hover:text-gray-900 text-gray-600 flex items-center">
                Women <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <ul className="absolute left-0 mt-2 w-56 bg-white border shadow-lg rounded-md z-50 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity">
                <li>
                  <Link href="/women/201" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Womens Black Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/women/202" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Womens Brown Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/women/203" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Womens Hooded Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/women/204" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Womens Biker Style Leather Jackets</Link>
                </li>
                <li>
                  <Link href="/women/205" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Womens Leather Coats</Link>
                </li>
                <li>
                  <Link href="/women/206" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Women Leather Blazers</Link>
                </li>
                <li>
                  <Link href="/women/207" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Womens Petite Jackets</Link>
                </li>
                <li>
                  <Link href="/women/208" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Womens Shearling Jackets</Link>
                </li>
                <li>
                  <Link href="/women/209" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Womens Suede Jackets</Link>
                </li>
                <li>
                  <Link href="/women/210" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Women Tall Jackets</Link>
                </li>
              </ul>
            </div>
            <Link href="/new_arrivals" className="hover:text-gray-900 text-gray-600">Prom</Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <div className="relative border border-gray-300 p-2 rounded-lg">
              <input
                type="text"
                placeholder="Search Products"
                className="w-70 pr-10 text-sm font-medium"
                // Remove value and onChange as searchTerm/setSearchTerm are undefined in this file
              />
              {/* Remove <Search /> as it is undefined */}
            </div>

            <div className="flex items-center space-x-1">
              <div className="w-6 h-4 bg-red-500 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-white to-blue-500"></div>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>

            <Heart className="w-6 h-6 text-gray-600 cursor-pointer" />
            <div className="relative">
              <ShoppingCart className="w-6 h-6 text-gray-600 cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{totalItems}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8 bg-white shadow-lg rounded-lg mt-8">
        {/* Left Column - Product Images */}
        <div className="w-full lg:w-1/2 flex flex-col items-center">
          <div className="w-full max-w-md border border-gray-200 rounded-lg overflow-hidden">
            <Image
              src={product.img}
              alt={product.title}
              width={600}
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          {/* Thumbnails - if multiple images are available */}
          {/* You'd typically map through product.images here */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              {
                position: "center",
                alt: "Front View",
                transform: "scale(1.05)",
              },
              {
                position: "80% 50%",
                alt: "Left Angle",
                transform: "scale(1.15) rotate(-6deg)",
              },
              {
                position: "20% 50%",
                alt: "Right Angle",
                transform: "scale(1.1) rotate(5deg)",
              },
              {
                position: "50% 20%",
                alt: "Top Angle",
                transform: "scale(1.2)",
              },
              {
                position: "50% 80%",
                alt: "Bottom Angle",
                transform: "scale(1.05) rotate(-4deg)",
              },
              {
                position: "60% 60%",
                alt: "Detail Angle",
                transform: "scale(1.18) rotate(8deg)",
              },
            ].map((thumb, index) => (
              <button
                key={index}
                type="button"
                // No onClick handler as onSelect is not defined in this scope
                className={`border rounded-lg overflow-hidden cursor-pointer transition-colors border-gray-300 hover:border-[#001B52]`}
                aria-label={`Select ${thumb.alt}`}
              >
                <Image
            src={product.img || "/placeholder.svg"}
            alt={`${product.title} - ${thumb.alt}`}
            width={120}
            height={150}
            className="w-full h-32 sm:h-36 md:h-40 object-cover transform transition-transform duration-300"
            style={{
              objectPosition: thumb.position,
              transform: thumb.transform,
            }}
            priority={index === 0}
          />
        </button>
      ))}
    </div>

        </div>

        {/* Right Column - Product Details */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{product.title}</h1>
            <span className="text-sm text-gray-500">In Stock</span>
          </div>

          {/* Star Rating and Reviews */}
          <div className="flex items-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`}
              />
            ))}
            <span className="text-gray-600">(66 reviews)</span>
          </div>

          {/* Price Section */}
          <div className="flex items-baseline space-x-3">
            <span className="text-3xl font-extrabold text-[#D31E37]">${product.price}.00</span>
            <span className="text-xl text-gray-500 line-through">${product.originalPrice}.00</span>
            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm font-bold">
              {product.discount}
            </span>
          </div>

          {/* Delivery & Payment Info */}
          <div className="flex items-center space-x-2 text-sm text-green-700 font-medium">
            <span className="text-green-600">Fastest Delivery:</span> Get it in 3-4 Days
              {timeLeft.hours > 0 && `${timeLeft.hours}h `}
              {timeLeft.minutes > 0 && `${timeLeft.minutes}m `}
              {timeLeft.seconds > 0 && `${timeLeft.seconds}s `}
          </div>

          {/* Size Selector */}
          <div className="flex items-center space-x-4">
            <label htmlFor="size" className="text-gray-700 font-medium">Size:</label>
            <div className="relative">
              <select
                id="size"
                className="block appearance-none w-full bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded-md shadow-sm leading-tight focus:outline-none focus:ring-2 focus:ring-[#001B52] focus:border-transparent"
                value={selectedSize || ""}
                onChange={(e) => setSelectedSize(e.target.value)}
              >
                <option value="">Choose a size</option>
                {(product.sizes as string[] | undefined)?.map((size: string) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 w-5 h-5" />
            </div>
            <button className="text-sm text-[#001B52] font-medium">Sizing Info</button>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center space-x-4">
            <label htmlFor="quantity" className="text-gray-700 font-medium">Quantity:</label>
            <div className="flex items-center border border-gray-300 rounded-md">
              <button
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="p-2 border-r border-gray-300 text-gray-600 hover:bg-gray-100 rounded-l-md"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                type="text"
                className="w-12 text-center border-none focus:ring-0 focus:outline-none"
                value={quantity}
                readOnly
              />
              <button
                onClick={() => setQuantity((prev) => prev + 1)}
                className="p-2 border-l border-gray-300 text-gray-600 hover:bg-gray-100 rounded-r-md"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() => {
              if (!selectedSize) {
                alert("Please select a size.");
                return;
              }
              addItem({ productId: product.id, title: product.title, price: product.price, img: product.img, size: selectedSize }, quantity);
              alert(`Added ${quantity} x ${product.title} (Size: ${selectedSize}) to cart`);
            }}
            className="w-full bg-[#D31E37] text-white py-3 rounded-md font-semibold text-lg hover:bg-red-700 transition-colors"
          >
            Add To Cart
          </button>

          {/* Add to Wishlist, Compare, SKU */}
          <div className="flex items-center space-x-6 text-sm text-gray-600 font-medium">
            <button className="flex items-center space-x-1 hover:text-[#001B52]">
              <Heart className="w-4 h-4" /> <span>Add to Wishlist</span>
            </button>
            <span>SKU: FJ-{product.id}</span>
          </div>

          {/* Product Details Section */}
          <div className="mt-8 border-t border-gray-200 pt-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">PRODUCT DETAILS</h2>
            <p className="text-gray-700 leading-relaxed mb-4">{product.description || "No description available."}</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Style: Asymmetrical</li>
              <li>Closure: Long-lasting metal zipper (left side)</li>
              <li>Cuffs: Zipper Cuffs</li>
              <li>Pockets: 2 Chest, 2 Waist & 1 Inside for cellphone</li>
              <li>Extra: Waist Belt, Shoulder Epaulets</li>
              <li>Color: Red</li>
              <li>Recommended: Professional Leather Clean Only</li>
            </ul>
            <p className="mt-4 text-sm text-gray-600 font-medium">
              Please note: <br />
              - Biker-Inspired Design – Classic asymmetrical zipper and bold silhouette.<br />
              - No Protective Armor – Designed purely for fashion. Not intended for motorcycle riding.
            </p>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-200 text-center">
            <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-green-600 mb-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-semibold text-gray-800">Free Insurance!</p>
              <p className="text-sm text-gray-600">We Guarantee Protection & Free Replacement</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-indigo-600 mb-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9.75h19.5M2.25 11.25h19.5M12 18.75V21m-4.5-2.25H9.75M12 18.75h-.75M4.5 9h15V5.25a2.25 2.25 0 00-2.25-2.25H4.5A2.25 2.25 0 002.25 5.25v3.75zM12 18.75h-3m-1.5 0H12" />
              </svg>
              <p className="font-semibold text-gray-800">Safe Payments</p>
              <p className="text-sm text-gray-600">via Cards, PayPal & G-Pay</p>
            </div>
          </div>

          {/* Customer Reviews Summary */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Customer Reviews</h2>
            <button className="bg-[#001B52] text-white px-6 py-2 rounded-md hover:bg-[#D31E37] transition-colors">Write A Review</button>
          </div>
        </div>
      </main>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto p-4 md:p-8 bg-white shadow-lg rounded-lg mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Example Review 1 */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < 5 ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
              ))}
              <span className="ml-2 font-semibold text-gray-800">Beautiful Jacket</span>
            </div>
            <p className="text-sm text-gray-500 mb-1">Ally - Verified buyer</p>
            <p className="text-gray-700 leading-relaxed">
              I cannot express how thrilled I am with this purchase. This was my first time ordering from this store, and I was blown away. The quality of the product itself is top-notch. It feels premium, fits comfortably, and I've already received multiple compliments. I will absolutely be ordering again and recommending this store to my friends!
            </p>
          </div>

          {/* Example Review 2 */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
              ))}
              <span className="ml-2 font-semibold text-gray-800">Flattering!</span>
            </div>
            <p className="text-sm text-gray-500 mb-1">Ashley - Verified buyer</p>
            <p className="text-gray-700 leading-relaxed">
              I followed the size chart and the fit was perfect! It hugs in the right places without feeling tight. The belt lets me adjust it slightly at the waist which helps a lot. It gives such a nice shape and looks amazing draped or open. Definitely one of the most flattering jackets I own.
            </p>
          </div>

          {/* Add more reviews as needed */}
        </div>
        <div className="text-center mt-6 text-sm text-gray-600">
          Showing reviews 1-15 of 66 | <Link href="#" className="text-[#001B52] hover:underline">Next</Link>
        </div>
      </section>

      {/* You May Also Like Section */}
      <section className="max-w-7xl mx-auto p-4 md:p-8 bg-white shadow-lg rounded-lg mt-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">YOU MAY ALSO LIKE</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Example Product Card */}
          {/* Assuming 'products' is defined elsewhere or passed as a prop */}
          {/* For now, using a placeholder or a dummy array */}
          {/* In a real application, you'd fetch or pass a list of products */}
          {/* Example: const products = [...]; */}
          {/* For demonstration, let's assume a dummy array */}
          {products.slice(0, 4).map((prod) => (
            <div
              key={prod.id}
              className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <Link
                href={`/products/${prod.id}`}
                className="block"
              >
                <div className="relative">
                  <Image
                    src={prod.img}
                    alt={prod.title}
                    width={300}
                    height={400}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                    {prod.discount}
                  </div>
                  <div className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-[#001B52]">
                    {prod.title}
                  </h3>
                  <p className="text-gray-600 text-xs mb-3 line-clamp-3">
                    {prod.description || "No description available."}
                  </p>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-[#001B52]">${prod.price}</span>
                    <span className="text-sm text-gray-500 line-through">${prod.originalPrice}</span>
                  </div>

                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">(4.5)</span>
                  </div>
                </div>
              </Link>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addItem({ productId: prod.id, title: prod.title, price: prod.price, img: prod.img }, 1);
                }}
                className="mt-2 w-full bg-[#001B52] text-white py-2 rounded-md font-medium hover:bg-[#D31E37] transition-colors"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
        {/* Footer is removed as per the edit hint */}
      </section>

    </div>
  );
}
