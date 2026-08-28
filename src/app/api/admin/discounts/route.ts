import { NextRequest, NextResponse } from 'next/server';
import { client, writeClient } from '@/sanity/lib/client';
import { auth } from '@/lib/adminAuth';

export async function GET() {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const discountCodes = await client.fetch(
      `*[_type == "discount"] | order(code asc)`
    );

    return NextResponse.json({ success: true, data: discountCodes });
  } catch (error: unknown) {
    console.error('Error fetching discount codes:', error);
    const message = error instanceof Error ? error.message : 'Failed to fetch discount codes';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { code, type, value, minOrderAmount, expirationDate, usageLimit, isActive } = body;

    // Basic validation
    if (!code || !type || value === undefined) {
      return NextResponse.json({ success: false, error: 'Missing required discount fields' }, { status: 400 });
    }

    const discountDoc = {
      _type: 'discount',
      code,
      type,
      value,
      minOrderAmount: minOrderAmount || undefined,
      expirationDate: expirationDate || undefined,
      usageLimit: usageLimit || undefined,
      isActive,
      usedCount: 0, // Initialize to 0
    };

    const newDiscount = await writeClient.create(discountDoc);

    return NextResponse.json({ success: true, data: newDiscount });
  } catch (error: unknown) {
    console.error('Error creating discount code:', error);
    const message = error instanceof Error ? error.message : 'Failed to create discount code';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
