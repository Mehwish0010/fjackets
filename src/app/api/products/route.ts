import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get('categorySlug');
    const subcategorySlug = searchParams.get('subcategorySlug');
    const search = searchParams.get('search');
    const newArrival = searchParams.get('newArrival');
    const bestSeller = searchParams.get('bestSeller');
    const sale = searchParams.get('sale');
    const sort = searchParams.get('sort');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');

    let filter = '_type == "product"';
    const params: { [key: string]: any } = {};

    if (subcategorySlug) {
      filter += ` && subcategory->slug.current == $subcategorySlug`;
      params.subcategorySlug = subcategorySlug;
    } else if (categorySlug) {
      filter += ` && category->slug.current == $categorySlug`;
      params.categorySlug = categorySlug;
    }

    if (search) {
      filter += ` && (name match $search || description match $search || sku match $search)`;
      params.search = `*${search}*`;
    }

    if (newArrival === 'true') {
      filter += ` && newArrival == true`;
    }

    if (bestSeller === 'true') {
      filter += ` && bestSeller == true`;
    }

    if (sale === 'true') {
      filter += ` && defined(originalPrice) && originalPrice > price`;
    }

    let orderClause = '_createdAt desc';
    if (sort === 'price_asc') orderClause = 'price asc';
    else if (sort === 'price_desc') orderClause = 'price desc';
    else if (sort === 'newest') orderClause = '_createdAt desc';

    const productsQuery = groq`
      *[${filter}] | order(${orderClause}) [${(page - 1) * limit}...${page * limit}] {
        _id,
        name,
        slug,
        image {
          asset->{
            _ref,
            url
          }
        },
        gallery[] {
          asset->{
            _ref,
            url
          }
        },
        description,
        price,
        originalPrice,
        discount,
        'category': category->title,
        sizes,
        colors,
        sku,
        inStock,
        bestSeller,
        newArrival,
        stock
      }
    `;
    const totalProductsQuery = groq`count(*[${filter}])`;

    const products = await client.fetch(productsQuery, params);
    const totalProducts = await client.fetch(totalProductsQuery, params);

    const totalPages = Math.ceil(totalProducts / limit);

    return NextResponse.json({
      success: true,
      data: {
        products: products,
        pagination: {
          currentPage: page,
          totalPages,
          totalProducts: totalProducts,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    }, { status: 200 });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
