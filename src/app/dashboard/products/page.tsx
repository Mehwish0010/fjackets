"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Edit, Trash2, PlusCircle, AlertTriangle } from "lucide-react";

interface SanityProduct {
  _id: string;
  _rev: string;
  _createdAt: string;
  _updatedAt: string;
  name: string;
  title: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  img: string;
  category: { _ref: string; _type: 'reference' };
  stock: number;
  slug?: { current: string };
  sizes?: string[];
  inStock?: boolean;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<SanityProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/admin/products');
        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await res.json();
        setProducts(data.data.map((p: any) => ({ ...p, title: p.name, category: p.category._ref, img: p.image?.asset?._ref || '' })));
      } catch (err: any) {
        setError(err.message || "Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleDeleteProduct = async (productId: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await fetch(`/api/admin/products/${productId}`, { method: 'DELETE' });
        if (!res.ok) {
          throw new Error('Failed to delete product');
        }
        setProducts((prevProducts) => prevProducts.filter((p) => p._id !== productId));
      } catch (err: any) {
        setError(err.message || 'Failed to delete product');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">{error}</div>;
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-8">
        <p>No products found. Add a new product!</p>
        <Link href="/dashboard/products/new">
          <PlusCircle className="w-10 h-10 text-indigo-600 inline-block" />
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Products Management</h1>
      <Link href="/dashboard/products/new" className="bg-indigo-600 text-white px-4 py-2 rounded-md mb-4 inline-block">
        Add New Product
      </Link>

      {error && <div className="text-center py-4 text-red-500">{error}</div>}

      {products.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Image src={product.img} alt={product.name} width={48} height={48} className="rounded-md object-cover" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.category?._ref || 'N/A'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${product.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.stock}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link href={`/dashboard/products/${product._id}`}
                      className="text-indigo-600 hover:text-indigo-900 mr-4">
                      <Edit className="w-5 h-5 inline" />
                    </Link>
                    <button
                      onClick={() => handleDeleteProduct(product._id)}
                      className="text-red-600 hover:text-red-900">
                      <Trash2 className="w-5 h-5 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
