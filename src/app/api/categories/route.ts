import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';

export async function GET(_request: NextRequest) {
  try {
    const categoriesQuery = groq`
      *[_type == "category"] | order(title asc) {
        _id,
        title,
        slug,
        parent->{
          _id,
          title,
          slug
        }
      }
    `;
    const sanityCategories = await client.fetch(categoriesQuery);

    // Build a hierarchical structure
    const categoriesMap = new Map();
    sanityCategories.forEach((cat: any) => {
      categoriesMap.set(cat._id, { ...cat, subcategories: [] });
    });

    const topLevelCategories: any[] = [];
    sanityCategories.forEach((cat: any) => {
      if (cat.parent) {
        const parentCat = categoriesMap.get(cat.parent._id);
        if (parentCat) {
          parentCat.subcategories.push(categoriesMap.get(cat._id));
        }
      } else {
        topLevelCategories.push(categoriesMap.get(cat._id));
      }
    });

    return NextResponse.json({ data: topLevelCategories }, { status: 200 });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
