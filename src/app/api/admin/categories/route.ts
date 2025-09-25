import { NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { auth } from '@/lib/adminAuth';

export async function GET() {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const categories = await client.fetch(
      `*[_type == "category"] | order(title asc)`
    );

    return NextResponse.json({ success: true, data: categories });
  } catch (error: any) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}
