import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { auth } from '@/lib/adminAuth';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const order = await client.fetch(
      `*[_type == "order" && _id == $id][0]`,
      { id }
    );

    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: order });
  } catch (error: any) {
    console.error('Error fetching order:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch order' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();
    const { customerName, customerEmail, totalAmount, orderDate, status, paymentStatus, shippingAddress, items, trackingNumber, carrier } = body;

    if (!customerName || !customerEmail || totalAmount === undefined || !orderDate || !status || !paymentStatus || !shippingAddress || !items) {
      return NextResponse.json({ success: false, error: 'Missing required order fields' }, { status: 400 });
    }

    const updatedOrder = await client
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
  } catch (error: any) {
    console.error('Error updating order:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update order' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    await client.delete(id);

    return NextResponse.json({ success: true, message: 'Order deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting order:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete order' },
      { status: 500 }
    );
  }
}
