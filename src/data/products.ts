// lib/products.ts

// --------- Types ---------
export interface Product {
  id: number;
  title: string;
  price: number;
  originalPrice: number;
  discount: string;
  img: string;

  // ✅ slug kept only for optional SEO-friendly links (not required for lookups)
  slug?: string;

  // main categories: men | women | sale | promo
  category: string[];

  // sub-categories like jackets | biker | hooded | casual etc.
  subCategory?: string[];
  sizes?: string[]; // Add sizes property
  description?: string; // Add description property
  stock?: number; // Add stock property for inventory management
}

// --------- Data ---------
export const products: Product[] = [
  {
    id: 1,
    title: "Mens Lambskin Leather Bike Style Jacket",
    price: 719,
    originalPrice: 980,
    discount: "34% OFF",
    img: "/black_jacket_1.gif",
    slug: "mens-cognac-harrington-leather-jacket",
    category: ["men", "sale"],
    subCategory: ["mens-black-leather-jackets"],
    sizes: ["S", "M", "L", "XL"],
    description: "A stylish lambskin leather jacket for men, perfect for biking or a casual look.",
  },
  {
    id: 2,
    title: "Mens Two Button Black Leather Blazer - Notch Lapel",
    price: 189,
    originalPrice: 280,
    discount: "32% OFF",
    img: "/black_jacket_2.gif",
    slug: "mens-two-button-leather-blazer",
    category: ["men", "sale"],
    subCategory: ["mens-black-leather-jackets"],
    sizes: ["M", "L", "XL"],
    description: "A classic two-button black leather blazer with a notch lapel, ideal for formal or semi-formal occasions.",
  },
  {
    id: 3,
    title: "Men's Black Biker Style Leather Jacket - Quilted Shoulder",
    price: 189,
    originalPrice: 320,
    discount: "41% OFF",
    img: "/black_jacket_3.gif",
    slug: "mens-black-biker-style-leather-jacket",
    category: ["men"],
    subCategory: ["mens-black-leather-jackets"],
    sizes: ["S", "L", "XL"],
    description: "A stylish black biker jacket with quilted shoulders, perfect for a rugged and fashionable look.",
  },
  {
    id: 4,
    title: "Mens Black Leather Bomber Jacket with Removable Hoods",
    price: 189,
    originalPrice: 300,
    discount: "37% OFF",
    img: "/black_jacket_4.jpg",
    slug: "mens-black-leather-bomber-jacket-with-removable-hoods",
    category: ["men", "promo"],
    subCategory: ["mens-black-leather-jackets"],
    sizes: ["M", "XL", "XXL"],
    description: "A versatile black leather bomber jacket with removable hood, offering style and practicality.",
  },
  {
    id: 5,
    title: "Negan Men's Black Asymmetrical Belted Biker Style Leather Jacket",
    price: 199,
    originalPrice: 320,
    discount: "38% OFF",
    img: "/black_jacket_5.gif",
    slug: "negan-mens-black-asymmetrical-belted-biker-leather-jacket",
    category: ["men", "sale"],
    subCategory: ["mens-black-leather-jackets"],
    sizes: ["S", "M", "L"],
    description: "An edgy asymmetrical belted biker jacket inspired by Negan, perfect for a bold statement.",
  },
  
  {
    id: 6,
    title: "Mens Black Hooded Leather Jacket",
    price: 219,
    originalPrice: 350,
    discount: "37% OFF",
    img: "/black_jacket_6.gif",
    slug: "mens-black-hooded-leather-jacket",
    category: ["men"],
    subCategory: ["mens-black-leather-jackets"],
    sizes: ["L", "XL"],
    description: "A comfortable and stylish black hooded leather jacket, great for a casual yet cool look.",
  },

  {
    id: 7,
    title: "Mens Black Hooded Leather Jacket",
    price: 219,
    originalPrice: 350,
    discount: "37% OFF",
    img: "/black_jacket_7.gif",
    slug: "mens-black-hooded-leather-jacket",
    category: ["men", "new-arrivals"],
    subCategory: ["mens-black-leather-jackets"],
    sizes: ["S", "M"],
    description: "A modern black hooded leather jacket, a new arrival that combines comfort and style.",
  },
  // ➕ add more products...
];

// --------- Helper Functions (ID-based) ---------

// ✅ Get product by numeric ID
export const getProductById = (id: number): Product | undefined =>
  products.find((p) => p.id === id);

// ✅ Get all products
export const getAllProducts = (): Product[] => products;

// ✅ Filter by main category (men / women / sale / promo)
export const getProductsByCategory = (category: string): Product[] =>
  products.filter((p) =>
    p.category.some((c) => c.toLowerCase() === category.toLowerCase())
  );

// ✅ Filter by sub-category (jackets / biker / hooded / etc.)
export const getProductsBySubCategory = (sub: string): Product[] =>
  products.filter((p) =>
    p.subCategory?.some((s) => s.toLowerCase() === sub.toLowerCase())
  );

// ✅ Combined filter (main category + sub-category)
export const getProductsByCategoryAndSub = (
  category: string,
  sub: string
): Product[] =>
  products.filter(
    (p) =>
      p.category.some((c) => c.toLowerCase() === category.toLowerCase()) &&
      p.subCategory?.some((s) => s.toLowerCase() === sub.toLowerCase())
  );
