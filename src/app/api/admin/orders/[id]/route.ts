import { NextRequest, NextResponse } from 'next/server';
import { client, writeClient } from '@/sanity/lib/client';
import { auth } from '@/lib/adminAuth';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const order = await client.fetch(
      `*[_type == "order" && _id == $id][0]`,
      { id }
    );

    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: order });
  } catch (error: unknown) {
    console.error('Error fetching order:', error);
    const message = error instanceof Error ? error.message : 'Failed to fetch order';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { customerName, customerEmail, totalAmount, orderDate, status, paymentStatus, shippingAddress, items, trackingNumber, carrier } = body;

    if (!customerName || !customerEmail || totalAmount === undefined || !orderDate || !status || !paymentStatus || !shippingAddress || !items) {
      return NextResponse.json({ success: false, error: 'Missing required order fields' }, { status: 400 });
    }

    const updatedOrder = await writeClient
      .patch(id)
      .set({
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
      })
      .commit();

    return NextResponse.json({ success: true, data: updatedOrder });
  } catch (error: unknown) {
    console.error('Error updating order:', error);
    const message = error instanceof Error ? error.message : 'Failed to update order';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    await writeClient.delete(id);

    return NextResponse.json({ success: true, message: 'Order deleted successfully' });
  } catch (error: unknown) {
    console.error('Error deleting order:', error);
    const message = error instanceof Error ? error.message : 'Failed to delete order';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
