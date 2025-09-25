import { NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client'; // Adjust path as needed
import { auth } from '@/lib/adminAuth';

export async function GET() {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const products = await client.fetch(
      `*[_type == "product"] | order(name asc)`
    );

    return NextResponse.json({ success: true, data: products });
  } catch (error: any) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, slug, description, price, originalPrice, discount, category, sizes, colors, sku, inStock, bestSeller, newArrival, img, stock } = body;

    // Basic validation
    if (!title || !slug || !price || !category || !img || stock === undefined) {
      return NextResponse.json({ success: false, error: 'Missing required product fields' }, { status: 400 });
    }

    // Sanity specific data preparation
    const productDoc = {
      _type: 'product',
      name: title,
      slug: { current: slug, _type: 'slug' },
      description: [{ _type: 'block', children: [{ _type: 'span', text: description }] }], // Simplified block content
      price: Number(price),
      originalPrice: Number(originalPrice),
      discount,
      category: { _ref: category, _type: 'reference' }, // Reference to category ID
      sizes: sizes || [],
      colors: colors || [],
      sku,
      inStock,
      bestSeller,
      newArrival,
      stock: Number(stock), // Include stock
      image: { _type: 'image', asset: { _ref: img } }, // Assuming img is asset ID or URL Sanity can handle
    };

    const newProduct = await client.create(productDoc);

    return NextResponse.json({ success: true, data: newProduct });
  } catch (error: any) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create product' },
      { status: 500 }
    );
  }
}
