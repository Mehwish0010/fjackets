import { NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client'; // Adjust path as needed
import { auth } from '@/lib/adminAuth';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    const product = await client.fetch(
      `*[_type == "product" && _id == $id][0]`,
      { id }
    );

    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: product });
  } catch (error: any) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();
    const { title, slug, description, price, originalPrice, discount, category, sizes, colors, sku, inStock, bestSeller, newArrival, img, stock } = body;

    // Basic validation
    if (!title || !slug || !price || !category || !img || stock === undefined) {
      return NextResponse.json({ success: false, error: 'Missing required product fields' }, { status: 400 });
    }

    const updatedProduct = await client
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
        stock: Number(stock), // Include stock
        image: { _type: 'image', asset: { _ref: img } },
      })
      .commit();

    return NextResponse.json({ success: true, data: updatedProduct });
  } catch (error: any) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update product' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    await client.delete(id);

    return NextResponse.json({ success: true, message: 'Product deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete product' },
      { status: 500 }
    );
  }
}
