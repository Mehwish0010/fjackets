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
  } catch (error: unknown) {
    console.error('Error fetching categories:', error);
    const message = error instanceof Error ? error.message : 'Failed to fetch categories';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
