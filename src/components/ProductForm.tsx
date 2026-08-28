"use client";

import { X, Plus, Minus } from 'lucide-react';
import { writeClient } from '@/sanity/lib/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Product } from '../types/product'; // Updated path for Product type

interface ProductFormProps {
  initialData?: Product; // For editing existing products
}

export default function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<Partial<Product>>(
    initialData || {
      title: '',
      slug: '',
      description: '',
      price: 0,
      originalPrice: 0,
      discount: '',
      category: '',
      sizes: [],
      colors: [],
      sku: '',
      inStock: true,
      bestSeller: false,
      newArrival: false,
      img: '',
      stock: 0,
    }
  );
  const [categories, setCategories] = useState<{ _id: string; title: string }[]>([]);
  const [newSize, setNewSize] = useState<string>('');
  const [newColor, setNewColor] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev: Partial<Product>) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (initialData) {
        // Update existing product
        await writeClient.patch(initialData._id).set(formData).commit();
      } else {
        // Create new product
        await writeClient.create({ _type: 'product', ...formData });
      }
      router.push('/admin/products');
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title || ''}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          required
        />
      </div>

      <div>
        <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
          Slug
        </label>
        <input
          type="text"
          id="slug"
          name="slug"
          value={formData.slug || ''}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          required
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description || ''}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          rows={4}
        />
      </div>

      <div>
        <label htmlFor="price" className="block text-sm font-medium text-gray-700">
          Price
        </label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price || 0}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          required
          min="0"
          step="0.01"
        />
      </div>

      <div>
        <label htmlFor="originalPrice" className="block text-sm font-medium text-gray-700">
          Original Price
        </label>
        <input
          type="number"
          id="originalPrice"
          name="originalPrice"
          value={formData.originalPrice || 0}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          min="0"
          step="0.01"
        />
      </div>

      <div>
        <label htmlFor="discount" className="block text-sm font-medium text-gray-700">
          Discount (%)
        </label>
        <input
          type="number"
          id="discount"
          name="discount"
          value={formData.discount || ''}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          min="0"
          step="0.1"
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700">
          Category
        </label>
        <select
          id="category"
          name="category"
          value={formData.category || ''}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          required
        >
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="sizes" className="block text-sm font-medium text-gray-700">
          Sizes
        </label>
        <div className="flex flex-wrap items-center gap-2 mt-1">
          {formData.sizes?.map((size: string, index: number) => (
            <span
              key={index}
              className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
            >
              {size}
              <button
                type="button"
                onClick={() =>
                  setFormData((prev: Partial<Product>) => ({
                    ...prev,
                    sizes: prev.sizes?.filter((s: string) => s !== size),
                  }))
                }
                className="ml-2 text-gray-500 hover:text-gray-700"
              >
                <X className="h-4 w-4" />
              </button>
            </span>
          ))}
          <input
            type="text"
            placeholder="Add size"
            value={newSize}
            onChange={(e) => setNewSize(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if (newSize.trim()) {
                  setFormData((prev: Partial<Product>) => ({
                    ...prev,
                    sizes: [...(prev.sizes || []), newSize.trim()],
                  }));
                  setNewSize('');
                }
              }
            }}
            className="flex-grow border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="colors" className="block text-sm font-medium text-gray-700">
          Colors
        </label>
        <div className="flex flex-wrap items-center gap-2 mt-1">
          {formData.colors?.map((color: string, index: number) => (
            <span
              key={index}
              className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
            >
              {color}
              <button
                type="button"
                onClick={() =>
                  setFormData((prev: Partial<Product>) => ({
                    ...prev,
                    colors: prev.colors?.filter((c: string) => c !== color),
                  }))
                }
                className="ml-2 text-gray-500 hover:text-gray-700"
              >
                <X className="h-4 w-4" />
              </button>
            </span>
          ))}
          <input
            type="text"
            placeholder="Add color"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if (newColor.trim()) {
                  setFormData((prev: Partial<Product>) => ({
                    ...prev,
                    colors: [...(prev.colors || []), newColor.trim()],
                  }));
                  setNewColor('');
                }
              }
            }}
            className="flex-grow border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="sku" className="block text-sm font-medium text-gray-700">
          SKU
        </label>
        <input
          type="text"
          id="sku"
          name="sku"
          value={formData.sku || ''}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          required
        />
      </div>

      {/* Stock Quantity */}
      <div>
        <label htmlFor="stock" className="block text-sm font-medium text-gray-700">Stock Quantity</label>
        <input
          type="number"
          id="stock"
          name="stock"
          value={formData.stock || 0}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
          required
          min="0"
          step="1"
        />
      </div>

      {/* Checkboxes for status */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center">
          <input
            id="inStock"
            type="checkbox"
            name="inStock"
            checked={formData.inStock || false}
            onChange={handleChange}
            className="h-4 w-4 text-[#001B52] border-gray-300 rounded focus:ring-[#001B52]"
          />
          <label htmlFor="inStock" className="ml-2 block text-sm text-gray-900">In Stock</label>
        </div>
        <div className="flex items-center">
          <input
            id="bestSeller"
            type="checkbox"
            name="bestSeller"
            checked={formData.bestSeller || false}
            onChange={handleChange}
            className="h-4 w-4 text-[#001B52] border-gray-300 rounded focus:ring-[#001B52]"
          />
          <label htmlFor="bestSeller" className="ml-2 block text-sm text-gray-900">Best Seller</label>
        </div>
        <div className="flex items-center">
          <input
            id="newArrival"
            type="checkbox"
            name="newArrival"
            checked={formData.newArrival || false}
            onChange={handleChange}
            className="h-4 w-4 text-[#001B52] border-gray-300 rounded focus:ring-[#001B52]"
          />
          <label htmlFor="newArrival" className="ml-2 block text-sm text-gray-900">New Arrival</label>
        </div>
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-[#001B52] hover:bg-[#D31E37] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#001B52] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Saving...' : (initialData ? 'Save Changes' : 'Add Product')}
        </button>
      </div>
    </form>
  );
}
