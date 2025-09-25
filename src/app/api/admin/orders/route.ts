import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { auth } from '@/lib/adminAuth';

export async function GET() {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const orders = await client.fetch(
      `*[_type == "order"] | order(orderDate desc)`
    );

    return NextResponse.json({ success: true, data: orders });
  } catch (error: any) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch orders' },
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
    // Validate and process incoming order data
    const { customerName, customerEmail, totalAmount, orderDate, status, paymentStatus, shippingAddress, items, trackingNumber, carrier } = body;

    if (!customerName || !customerEmail || totalAmount === undefined || !orderDate || !status || !paymentStatus || !shippingAddress || !items) {
      return NextResponse.json({ success: false, error: 'Missing required order fields' }, { status: 400 });
    }

    const orderDoc = {
      _type: 'order',
      customerName,
      customerEmail,
      totalAmount: Number(totalAmount),
      orderDate,
      status,
      paymentStatus,
      shippingAddress,
      items,
      trackingNumber: trackingNumber || undefined,
      carrier: carrier || undefined,
    };

    const newOrder = await client.create(orderDoc);

    return NextResponse.json({ success: true, data: newOrder });
  } catch (error: any) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create order' },
      { status: 500 }
    );
  }
}
