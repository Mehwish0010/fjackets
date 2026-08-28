import { NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!id) {
    return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
  }

  try {
    // Support lookup by both slug and _id
    const query = groq`
      *[_type == "product" && (slug.current == $id || _id == $id)][0]{
        _id,
        name,
        slug,
        description,
        "imageUrl": image.asset->url,
        gallery[]{ "url": asset->url },
        price,
        originalPrice,
        discount,
        sizes,
        colors,
        sku,
        inStock,
        stock,
        bestSeller,
        newArrival,
        category->{
          _id,
          title,
          "slug": slug.current
        },
        subcategory->{
          _id,
          title,
          "slug": slug.current
        }
      }
    `;

    const product = await client.fetch(query, { id });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ data: product });
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
