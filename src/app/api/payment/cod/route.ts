import { NextRequest, NextResponse } from 'next/server';
import { writeClient } from '@/sanity/lib/client';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { orderData } = body;

    if (!orderData || !orderData.items || orderData.items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Order data with items is required' },
        { status: 400 }
      );
    }

    if (!orderData.customerName || !orderData.shippingAddress) {
      return NextResponse.json(
        { success: false, error: 'Customer name and shipping address are required' },
        { status: 400 }
      );
    }

    // Decrement stock for each purchased item
    for (const item of orderData.items) {
      if (item.id) {
        await writeClient
          .patch(item.id)
          .dec({ stock: item.quantity })
          .commit();
      }
    }

    // Create order document in Sanity
    const orderDoc = {
      _type: 'order',
      customerName: orderData.customerName,
      customerEmail: '',
      totalAmount: orderData.total,
      orderDate: new Date().toISOString(),
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod: 'cod',
      shippingAddress: {
        address: orderData.shippingAddress || '',
        city: orderData.shippingCity || '',
        state: orderData.shippingState || '',
        zip: orderData.shippingZip || '',
        country: orderData.shippingCountry || '',
      },
      items: orderData.items.map((item: any) => ({
        _key: item.id || String(Date.now() + Math.random()),
        productId: item.id || '',
        name: item.title || '',
        quantity: item.quantity || 1,
        price: item.price || 0,
        size: item.size || '',
      })),
    };

    const newOrder = await writeClient.create(orderDoc);

    return NextResponse.json({
      success: true,
      data: {
        orderId: newOrder._id,
        message: 'Order placed successfully! You will pay on delivery.',
      },
    });
  } catch (error) {
    console.error('Error creating COD order:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
