"use client";

import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";

interface SanityProduct {
  _id: string;
  name: string;
  slug: { current: string };
  image: { asset: { _ref: string; url: string } };
  img: string; // for compatibility with existing components
  gallery?: Array<{ asset: { _ref: string; url: string } }>;
  description?: any; // Portable Text from Sanity
  price: number;
  originalPrice?: number;
  discount?: string;
  category: string;
  sizes?: string[];
  colors?: string[];
  sku?: string;
  inStock?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  stock?: number;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export default function ProductsPage() {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<SanityProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);

  // Helper to convert Sanity Portable Text to plain text
  const portableTextToPlainText = (blocks: any) => {
    if (!blocks) return "";
    return blocks
      .map((block: any) =>
        block.children?.map((child: any) => child.text).join("") || ""
      )
      .join("\n");
  };

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const currentCategorySlug = searchParams.get("categorySlug");
      const currentSubcategorySlug = searchParams.get("subcategorySlug");
      const currentSearchTerm = searchParams.get("search");
      const isNewArrival = searchParams.get("newArrival");
      const isBestSeller = searchParams.get("bestSeller");
      const isSale = searchParams.get("sale");
      const currentSort = searchParams.get("sort");
      const currentPage = searchParams.get("page");

      let queryString = "";
      if (currentSubcategorySlug) queryString += `subcategorySlug=${currentSubcategorySlug}&`;
      else if (currentCategorySlug) queryString += `categorySlug=${currentCategorySlug}&`;
      if (currentSearchTerm) queryString += `search=${currentSearchTerm}&`;
      if (isNewArrival) queryString += `newArrival=${isNewArrival}&`;
      if (isBestSeller) queryString += `bestSeller=${isBestSeller}&`;
      if (isSale) queryString += `sale=${isSale}&`;
      if (currentSort) queryString += `sort=${currentSort}&`;
      if (currentPage) queryString += `page=${currentPage}&`;

      const res = await fetch(`/api/products?${queryString}`);
      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();

      // Map products to handle images and plain text description
      const mappedProducts = data.data.products.map((p: any) => ({
        ...p,
        img: p.image?.asset?.url || "/placeholder-image.jpg",
        title: p.name,
        description: portableTextToPlainText(p.description),
      }));

      setProducts(mappedProducts);
      setPagination(data.data.pagination);
    } catch (err: any) {
      console.error("Error fetching products:", err);
      setError(err.message || "Failed to load products.");
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleCategoryFilter = (filterKey: string) => {
    const newParams = new URLSearchParams();
    if (filterKey === "all") {
      // no params
    } else if (filterKey === "newArrival") {
      newParams.set("newArrival", "true");
    } else if (filterKey === "bestSeller") {
      newParams.set("bestSeller", "true");
    } else if (filterKey === "sale") {
      newParams.set("sale", "true");
    } else {
      newParams.set("categorySlug", filterKey);
    }
    const currentSort = searchParams.get("sort");
    if (currentSort) newParams.set("sort", currentSort);
    router.push(`/shop?${newParams.toString()}`);
  };

  const handleSortChange = (sortValue: string) => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete("page");
    if (sortValue) {
      newParams.set("sort", sortValue);
    } else {
      newParams.delete("sort");
    }
    router.push(`/shop?${newParams.toString()}`);
  };

  const handlePageChange = (newPage: number) => {
    const newParams = new URLSearchParams(searchParams.toString());
    if (newPage > 1) {
      newParams.set("page", String(newPage));
    } else {
      newParams.delete("page");
    }
    router.push(`/shop?${newParams.toString()}`);
  };

  const activeFilter =
    searchParams.get("subcategorySlug") ||
    searchParams.get("categorySlug") ||
    (searchParams.get("newArrival") === "true" ? "newArrival" : null) ||
    (searchParams.get("bestSeller") === "true" ? "bestSeller" : null) ||
    (searchParams.get("sale") === "true" ? "sale" : null) ||
    "all";

  return (
    <div className="bg-white">
      {/* Promo Bar */}
      <section className="w-full">
        <div className="bg-[#001B52] text-white flex flex-wrap items-center justify-center text-center font-semibold text-lg py-3 px-4">
          <span className="mr-6">LIMITED TIME SPECIAL</span>
          <span className="bg-[#D31E37] px-4 py-1 font-bold text-white text-xl">UPTO 47% OFF</span>
          <span className="ml-6">
            EXTRA $25 OFF + FREE SHIPPING, CODE: <span className="font-bold">WD25</span>
          </span>
        </div>
      </section>

      {/* Category Filter Buttons + Sort */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-4 justify-center mb-4">
          {["all", "men", "women", "sale", "newArrival", "bestSeller"].map((filterKey) => (
            <button
              key={filterKey}
              onClick={() => handleCategoryFilter(filterKey)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeFilter === filterKey
                  ? "bg-[#001B52] text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {filterKey === "all"
                ? "All Products"
                : filterKey === "newArrival"
                ? "New Arrivals"
                : filterKey === "bestSeller"
                ? "Best Sellers"
                : filterKey[0].toUpperCase() + filterKey.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            {pagination ? `${pagination.totalProducts} products` : ""}
          </p>
          <select
            value={searchParams.get("sort") || ""}
            onChange={(e) => handleSortChange(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#001B52]"
          >
            <option value="">Sort: Default</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {loading && <div className="text-center py-8">Loading products...</div>}
      {error && <div className="text-center py-8 text-red-500">Error: {error}</div>}
      {!loading && !error && products.length === 0 && (
        <div className="col-span-full text-center py-12">
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 pb-8">
        {products.map((product) => (
          <Link
            key={product._id}
            href={`/products/${product.slug.current}`}
            className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div className="relative">
              <Image
                src={product.img}
                alt={product.name}
                width={300}
                height={400}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {product.discount && (
                <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                  {product.discount}
                </div>
              )}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleItem({
                    productId: product._id,
                    title: product.name,
                    price: product.price,
                    img: product.img,
                    slug: product.slug.current,
                  });
                }}
                className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
              >
                <Heart className={`w-4 h-4 ${isInWishlist(product._id) ? "text-red-500 fill-current" : "text-gray-600"}`} />
              </button>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-[#001B52]">
                {product.name}
              </h3>
              <p className="text-gray-600 text-xs mb-3 line-clamp-3">
                {product.description || "No description available."}
              </p>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-bold text-[#001B52]">${product.price.toFixed(2)}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
                )}
              </div>

              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                  />
                ))}
              </div>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addItem(
                    {
                      productId: product._id,
                      title: product.name,
                      price: product.price,
                      img: product.img,
                    },
                    1
                  );
                }}
                className="w-full bg-[#001B52] text-white py-2 rounded-md font-medium hover:bg-[#D31E37] transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="max-w-7xl mx-auto px-4 pb-12 flex items-center justify-center gap-2">
          <button
            onClick={() => handlePageChange(pagination.currentPage - 1)}
            disabled={!pagination.hasPrevPage}
            className="flex items-center gap-1 px-4 py-2 rounded-md border border-gray-300 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => handlePageChange(pageNum)}
              className={`w-10 h-10 rounded-md text-sm font-medium transition-colors ${
                pageNum === pagination.currentPage
                  ? "bg-[#001B52] text-white"
                  : "border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(pagination.currentPage + 1)}
            disabled={!pagination.hasNextPage}
            className="flex items-center gap-1 px-4 py-2 rounded-md border border-gray-300 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
