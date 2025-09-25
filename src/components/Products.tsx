// app/products/page.tsx
'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
// import { getAllProducts, Product } from '@/data/products'; // Removed static data import
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { Star, Heart, ShoppingCart } from 'lucide-react';

interface SanityProduct {
  _id: string;
  name: string;
  slug: { current: string };
  image: { asset: { _ref: string } };
  img: string; // Add this line
  gallery?: Array<{ asset: { _ref: string } }>;
  description?: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  category: string; // The category title, not reference
  sizes?: string[];
  colors?: string[];
  sku?: string;
  inStock?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  stock?: number;
}

export default function ProductsPages() {
  const [dynamicProducts, setDynamicProducts] = useState<SanityProduct[]>([]);
  const { addItem, items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/products'); // Fetch from new API route
        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await res.json();
        setDynamicProducts(data.data.map((p: any) => ({
          ...p,
          id: p._id, // Map _id to id for existing components expecting it
          img: p.image?.asset?._ref || '/placeholder-image.jpg', // Map image asset ref to img
          title: p.name, // Map name to title
          price: p.price,
          originalPrice: p.originalPrice || p.price,
          discount: p.discount || '0% OFF',
        })));
      } catch (err: any) {
        console.error("Error fetching products:", err);
        setError(err.message || "Failed to load products.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <div className="text-center py-8">Loading products...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  }

  if (dynamicProducts.length === 0) {
    return <div className="text-center py-8 text-gray-600">No products found.</div>;
  }

  return (
    <div className="py-4 px-4 sm:px-8 max-w-8xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-2">New Edits</h2>
      <p className="text-center text-blue-600 font-semibold mb-8 cursor-pointer text-xl">View More →</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 ">
        {dynamicProducts.map((product) => (
          <div
            key={product._id} // Use _id as key
            className="relative border-2 border-gray-200 shadow-sm p-4 rounded-lg hover:shadow-md transition"
          >
            <Link href={`/products/${product.slug.current}`} className="block"> {/* Use product.slug.current */}
              {/* Discount Badge */}
              {product.discount && (
                <div className="absolute top-2 right-2 bg-pink-600 text-white text-xs font-semibold px-2 py-1 rounded">
                  {product.discount}
                </div>
              )}

              {/* Image */}
              <div className="w-full h-86 relative mt-4">
                <Image
                  src={product.img} // Assuming img is now mapped from image.asset._ref
                  alt={product.name} // Use product.name for alt text
                  fill
                  className="object-contain max-w-full transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Delivery Badge */}
              <div className="mt-2 ">
                <span className="bg-blue-950 text-white text-xs font-semibold px-2 py-1 rounded">
                  Fastest Delivery
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm font-medium mt-2">{product.name}</h3> {/* Use product.name */}
              <p className="text-gray-600 text-xs mb-1 line-clamp-2">
                {product.description || "No description available."}
              </p>

              {/* Price */}
              <div className="mt-1 text-sm">
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="line-through text-gray-500">${product.originalPrice.toFixed(2)}</span>
                )}
                {' '}
                <span className="text-black font-semibold">${product.price.toFixed(2)}</span>
              </div>

              {/* Stars */}
              <div className="text-orange-500 text-sm flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                  />
                ))}
                <span className="text-black ml-1">32</span>
              </div>

              {/* Coupon Code */}
              {/* This section needs to be dynamic based on actual discount codes or removed if not applicable */}
              <p className="text-red-700 text-sm font-semibold font-poppins">
                Get It For ${product.price && (product.price - 25 > 0 ? (product.price - 25).toFixed(2) : product.price.toFixed(2))} Code: WD25
              </p>
            </Link>

            {/* Add to Cart Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addItem({ productId: product._id, title: product.name, price: product.price, img: product.img }, 1); // Use _id, name
              }}
              className="mt-2 w-full bg-[#001B52] text-white py-2 rounded-md font-medium hover:bg-[#D31E37] transition-colors"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}