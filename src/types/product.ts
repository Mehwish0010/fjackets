export interface Product {
  _id: string;
  title: string;
  name?: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  category: string;
  subcategory?: string;
  sizes: string[];
  colors: string[];
  sku: string;
  inStock: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  img: string;
  stock: number;
}
