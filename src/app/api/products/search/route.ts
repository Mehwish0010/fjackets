import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const minPrice = parseFloat(searchParams.get('minPrice') || '0');
    const maxPrice = parseFloat(searchParams.get('maxPrice') || '9999');
    const category = searchParams.get('category');
    const sortBy = searchParams.get('sortBy') || 'name';
    const sortOrder = searchParams.get('sortOrder') || 'asc';

    let filter = '_type == "product"';
    const params: { [key: string]: any } = {};

    if (query) {
      filter += ` && (name match $query || sku match $query)`;
      params.query = `*${query}*`;
    }

    filter += ` && price >= $minPrice && price <= $maxPrice`;
    params.minPrice = minPrice;
    params.maxPrice = maxPrice;

    if (category && category !== 'all') {
      filter += ` && category->slug.current == $category`;
      params.category = category;
    }

    const orderField = sortBy === 'price' ? 'price' : 'name';
    const orderDir = sortOrder === 'desc' ? 'desc' : 'asc';

    const productsQuery = groq`
      *[${filter}] | order(${orderField} ${orderDir}) {
        _id,
        name,
        slug,
        image { asset->{ _ref, url } },
        price,
        originalPrice,
        discount,
        "category": category->title,
        sizes,
        inStock,
        stock
      }
    `;

    const products = await client.fetch(productsQuery, params);

    return NextResponse.json({
      success: true,
      data: {
        products,
        totalResults: products.length,
        searchQuery: query,
        filters: { minPrice, maxPrice, category },
        sort: { by: sortBy, order: sortOrder }
      }
    });
  } catch (error) {
    console.error('Error searching products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to search products' },
      { status: 500 }
    );
  }
}
