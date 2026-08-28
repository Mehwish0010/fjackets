import { NextResponse } from 'next/server';
import { client, writeClient } from '@/sanity/lib/client';
import { auth } from '@/lib/adminAuth';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const product = await client.fetch(
      `*[_type == "product" && _id == $id][0]`,
      { id }
    );

    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: product });
  } catch (error: unknown) {
    console.error('Error fetching product:', error);
    const message = error instanceof Error ? error.message : 'Failed to fetch product';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { title, slug, description, price, originalPrice, discount, category, sizes, colors, sku, inStock, bestSeller, newArrival, img, stock } = body;

    // Basic validation
    if (!title || !slug || !price || !category || !img || stock === undefined) {
      return NextResponse.json({ success: false, error: 'Missing required product fields' }, { status: 400 });
    }

    const updatedProduct = await writeClient
      .patch(id)
      .set({
        name: title,
        slug: { current: slug, _type: 'slug' },
        description: [{ _type: 'block', children: [{ _type: 'span', text: description }] }],
        price: Number(price),
        originalPrice: Number(originalPrice),
        discount,
        category: { _ref: category, _type: 'reference' },
        sizes: sizes || [],
        colors: colors || [],
        sku,
        inStock,
        bestSeller,
        newArrival,
        stock: Number(stock),
        image: { _type: 'image', asset: { _ref: img } },
      })
      .commit();

    return NextResponse.json({ success: true, data: updatedProduct });
  } catch (error: unknown) {
    console.error('Error updating product:', error);
    const message = error instanceof Error ? error.message : 'Failed to update product';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    await writeClient.delete(id);

    return NextResponse.json({ success: true, message: 'Product deleted successfully' });
  } catch (error: unknown) {
    console.error('Error deleting product:', error);
    const message = error instanceof Error ? error.message : 'Failed to delete product';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
