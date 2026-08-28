"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, use } from "react";
import { Heart, Star, Minus, Plus, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toPlainText } from "@/lib/sanityUtils";

interface Product {
  _id: string;
  name: string;
  slug: { current: string };
  description?: any;
  imageUrl: string;
  gallery?: { url: string }[];
  price: number;
  originalPrice?: number;
  discount?: string;
  sizes?: string[];
  colors?: string[];
  sku?: string;
  inStock?: boolean;
  stock?: number;
  bestSeller?: boolean;
  newArrival?: boolean;
  category?: { _id: string; title: string; slug: string };
}

interface RelatedProduct {
  _id: string;
  name: string;
  slug: { current: string };
  image: { asset: { url: string } };
  price: number;
  originalPrice?: number;
  discount?: string;
}

export default function ProductDescriptionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<RelatedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFoundError, setNotFoundError] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  // Reviews state
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewStats, setReviewStats] = useState({ totalReviews: 0, avgRating: 0 });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({ reviewerName: '', rating: 5, title: '', body: '' });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${encodeURIComponent(id)}`);
        if (!res.ok) { setNotFoundError(true); return; }
        const data = await res.json();
        if (!data.data) { setNotFoundError(true); return; }
        setProduct(data.data);
        setSelectedImage(data.data.imageUrl);

        // Fetch reviews
        fetch(`/api/reviews?productId=${data.data._id}`)
          .then(r => r.json())
          .then(revData => {
            if (revData.success) {
              setReviews(revData.data.reviews);
              setReviewStats({ totalReviews: revData.data.totalReviews, avgRating: revData.data.avgRating });
            }
          })
          .catch(() => {});

        // Fetch related products
        if (data.data.category?.slug) {
          const relRes = await fetch(`/api/products?categorySlug=${data.data.category.slug}&limit=4`);
          if (relRes.ok) {
            const relData = await relRes.json();
            setRelatedProducts(
              relData.data.products
                .filter((p: any) => p._id !== data.data._id)
                .slice(0, 4)
            );
          }
        }
      } catch {
        // error handled by loading state
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading product...</p>
      </div>
    );
  }

  if (notFoundError || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Product Not Found</h1>
        <p className="text-gray-600">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <button onClick={() => router.push("/shop")} className="bg-[#001B52] text-white px-6 py-2 rounded-md hover:bg-[#D31E37] transition-colors">
          Back to Shop
        </button>
      </div>
    );
  }

  const description = toPlainText(product.description) || "No description available.";

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      alert("Please select a size");
      return;
    }
    addItem(
      {
        productId: product._id,
        title: product.name,
        price: product.price,
        img: product.imageUrl,
        size: selectedSize || undefined,
      },
      quantity
    );
    alert(`Added ${quantity} x ${product.name} to cart`);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <main className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8 bg-white shadow-lg rounded-lg mt-8">
        {/* Left Column - Product Images */}
        <div className="w-full lg:w-1/2 flex flex-col items-center">
          <div className="w-full max-w-md border border-gray-200 rounded-lg overflow-hidden">
            <Image
              src={selectedImage}
              alt={product.name}
              width={600}
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          {/* Thumbnails */}
          <div className="flex space-x-2 mt-4">
            <button onClick={() => setSelectedImage(product.imageUrl)}>
              <Image
                src={product.imageUrl}
                alt={product.name}
                width={80}
                height={100}
                className={`border rounded-md cursor-pointer ${selectedImage === product.imageUrl ? "border-[#001B52] border-2" : "border-gray-300"}`}
              />
            </button>
            {product.gallery?.map((img, i) => (
              <button key={i} onClick={() => setSelectedImage(img.url)}>
                <Image
                  src={img.url}
                  alt={`${product.name} ${i + 1}`}
                  width={80}
                  height={100}
                  className={`border rounded-md cursor-pointer ${selectedImage === img.url ? "border-[#001B52] border-2" : "border-gray-300"}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column - Product Details */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{product.name}</h1>
            <span className={`text-sm ${product.inStock !== false ? "text-green-600" : "text-red-600"}`}>
              {product.inStock !== false ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* Star Rating and Reviews */}
          <div className="flex items-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-5 h-5 ${i < Math.round(reviewStats.avgRating) ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
            ))}
            <span className="text-gray-600">({reviewStats.totalReviews} reviews)</span>
          </div>

          {/* Price Section */}
          <div className="flex items-baseline space-x-3">
            <span className="text-3xl font-extrabold text-[#D31E37]">${product.price.toFixed(2)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xl text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
            {product.discount && (
              <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm font-bold">
                {product.discount}
              </span>
            )}
          </div>

          {/* Delivery & Payment Info */}
          <div className="flex items-center space-x-2 text-sm text-green-700 font-medium">
            <span className="text-green-600">Fastest Delivery:</span> Get it in 3-4 Days
          </div>
          <p className="text-sm text-gray-600">
            Or 4 interest-free payments of ${(product.price / 4).toFixed(2)} with PayPal
          </p>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="flex items-center space-x-4">
              <label htmlFor="size" className="text-gray-700 font-medium">Size:</label>
              <div className="relative">
                <select
                  id="size"
                  className="block appearance-none w-full bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded-md shadow-sm leading-tight focus:outline-none focus:ring-2 focus:ring-[#001B52] focus:border-transparent"
                  value={selectedSize || ""}
                  onChange={(e) => setSelectedSize(e.target.value || null)}
                >
                  <option value="">Choose a size</option>
                  {product.sizes.map((size) => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 w-5 h-5" />
              </div>
              <button className="text-sm text-[#001B52] font-medium">Sizing Info</button>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center space-x-4">
            <label className="text-gray-700 font-medium">Quantity:</label>
            <div className="flex items-center border border-gray-300 rounded-md">
              <button
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="p-2 border-r border-gray-300 text-gray-600 hover:bg-gray-100 rounded-l-md"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input type="text" className="w-12 text-center border-none focus:ring-0 focus:outline-none" value={quantity} readOnly />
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
            onClick={handleAddToCart}
            disabled={product.inStock === false}
            className="w-full bg-[#D31E37] text-white py-3 rounded-md font-semibold text-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Add To Cart
          </button>

          {/* SKU & Wishlist */}
          <div className="flex items-center space-x-6 text-sm text-gray-600 font-medium">
            <button
              onClick={() => toggleItem({
                productId: product._id,
                title: product.name,
                price: product.price,
                img: product.imageUrl,
                slug: product.slug.current,
              })}
              className={`flex items-center space-x-1 ${isInWishlist(product._id) ? "text-red-500" : "hover:text-[#001B52]"}`}
            >
              <Heart className={`w-4 h-4 ${isInWishlist(product._id) ? "fill-current" : ""}`} />
              <span>{isInWishlist(product._id) ? "In Wishlist" : "Add to Wishlist"}</span>
            </button>
            {product.sku && <span>SKU: {product.sku}</span>}
          </div>

          {/* Product Details Section */}
          <div className="mt-8 border-t border-gray-200 pt-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">PRODUCT DETAILS</h2>
            <p className="text-gray-700 leading-relaxed mb-4 whitespace-pre-line">{description}</p>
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
              </svg>
              <p className="font-semibold text-gray-800">Safe Payments</p>
              <p className="text-sm text-gray-600">via Cards, PayPal & G-Pay</p>
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Customer Reviews</h2>
                {reviewStats.totalReviews > 0 && (
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.round(reviewStats.avgRating) ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">{reviewStats.avgRating} out of 5 ({reviewStats.totalReviews} reviews)</span>
                  </div>
                )}
              </div>
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="bg-[#001B52] text-white px-6 py-2 rounded-md hover:bg-[#D31E37] transition-colors"
              >
                {showReviewForm ? "Cancel" : "Write A Review"}
              </button>
            </div>

            {showReviewForm && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setReviewSubmitting(true);
                  try {
                    const res = await fetch('/api/reviews', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ productId: product._id, ...reviewForm }),
                    });
                    const data = await res.json();
                    if (data.success) {
                      setReviews(prev => [{ ...data.data, ...reviewForm, createdAt: new Date().toISOString() }, ...prev]);
                      setReviewStats(prev => ({
                        totalReviews: prev.totalReviews + 1,
                        avgRating: Math.round(((prev.avgRating * prev.totalReviews + reviewForm.rating) / (prev.totalReviews + 1)) * 10) / 10,
                      }));
                      setReviewForm({ reviewerName: '', rating: 5, title: '', body: '' });
                      setShowReviewForm(false);
                    } else {
                      alert(data.error || 'Failed to submit review');
                    }
                  } catch {
                    alert('Failed to submit review');
                  } finally {
                    setReviewSubmitting(false);
                  }
                }}
                className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input type="text" required value={reviewForm.reviewerName} onChange={e => setReviewForm(prev => ({ ...prev, reviewerName: e.target.value }))} className="w-full border border-gray-300 rounded-md p-2 focus:ring-[#001B52] focus:border-[#001B52] outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button key={star} type="button" onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}>
                        <Star className={`w-6 h-6 cursor-pointer ${star <= reviewForm.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Review Title</label>
                  <input type="text" required value={reviewForm.title} onChange={e => setReviewForm(prev => ({ ...prev, title: e.target.value }))} className="w-full border border-gray-300 rounded-md p-2 focus:ring-[#001B52] focus:border-[#001B52] outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
                  <textarea required rows={4} value={reviewForm.body} onChange={e => setReviewForm(prev => ({ ...prev, body: e.target.value }))} className="w-full border border-gray-300 rounded-md p-2 focus:ring-[#001B52] focus:border-[#001B52] outline-none" />
                </div>
                <button type="submit" disabled={reviewSubmitting} className="bg-[#001B52] text-white px-6 py-2 rounded-md hover:bg-[#D31E37] transition-colors disabled:bg-gray-400">
                  {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <section className="max-w-7xl mx-auto p-4 md:p-8 bg-white shadow-lg rounded-lg mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review) => (
              <div key={review._id} className="border-b border-gray-200 pb-6 mb-6">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
                  ))}
                  <span className="ml-2 font-semibold text-gray-800">{review.title}</span>
                </div>
                <p className="text-sm text-gray-500 mb-1">
                  {review.reviewerName} {review.verified && "- Verified buyer"}
                </p>
                <p className="text-gray-700 leading-relaxed">{review.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Letover Difference Section */}
      <section className="max-w-7xl mx-auto p-4 md:p-8 bg-white shadow-lg rounded-lg mt-8 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <Image src="/placeholder-image.jpg" alt="Leather Jackets Box" width={400} height={300} className="w-full h-auto object-contain" />
        </div>
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-3xl font-extrabold text-gray-900">LETOVER DIFFERENCE</h2>
          <div className="flex space-x-2">
            <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">Sustainable Style</span>
            <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">12 Years Of Expertise</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800">Sustainable Style</h3>
          <p className="text-gray-700 leading-relaxed">
            Minimal Waste. Maximum Impact. Every jacket tells a story of thoughtful craftsmanship and responsible sourcing. Made from locally sourced leather—ethically obtained as a natural by-product of the food industry—we transform what could be wasted into timeless fashion. Style you can wear proudly, knowing you're making an impact.
          </p>
          <button className="mt-4 bg-[#001B52] text-white px-6 py-2 rounded-md hover:bg-[#D31E37] transition-colors">Read More</button>
        </div>
      </section>

      {/* You May Also Like Section */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto p-4 md:p-8 bg-white shadow-lg rounded-lg mt-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">YOU MAY ALSO LIKE</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((prod) => (
              <Link
                key={prod._id}
                href={`/products/${prod.slug.current}`}
                className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative">
                  <Image
                    src={prod.image?.asset?.url || "/placeholder-image.jpg"}
                    alt={prod.name}
                    width={300}
                    height={400}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {prod.discount && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                      {prod.discount}
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-[#001B52]">
                    {prod.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-[#001B52]">${prod.price.toFixed(2)}</span>
                    {prod.originalPrice && prod.originalPrice > prod.price && (
                      <span className="text-sm text-gray-500 line-through">${prod.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">(4.5)</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
