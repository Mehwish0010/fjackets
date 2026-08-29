import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { writeClient } from '@/sanity/lib/client';

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-07-30.basil',
  });
}

export async function POST(request: NextRequest) {
  try {
    const stripe = getStripe();
    const body = await request.json();
    const { paymentIntentId } = body;

    if (!paymentIntentId) {
      return NextResponse.json(
        { success: false, error: 'Payment intent ID is required' },
        { status: 400 }
      );
    }

    // Retrieve the payment intent to confirm it was successful
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return NextResponse.json(
        { success: false, error: 'Payment not completed' },
        { status: 400 }
      );
    }

    // Parse items and shipping info from metadata
    const items = JSON.parse(paymentIntent.metadata?.items || '[]');
    const metadata = paymentIntent.metadata || {};

    // 1. Decrement stock for each purchased item
    for (const item of items) {
      if (item.id) {
        await writeClient
          .patch(item.id)
          .dec({ stock: item.quantity })
          .commit();
      }
    }

    // 2. Create order document in Sanity
    const customerName = [metadata.firstName, metadata.lastName].filter(Boolean).join(' ') || 'Guest';
    const orderDoc = {
      _type: 'order',
      customerName,
      customerEmail: metadata.customerEmail || '',
      totalAmount: paymentIntent.amount / 100, // Convert from cents
      orderDate: new Date().toISOString(),
      status: 'pending',
      paymentStatus: 'paid',
      paymentMethod: 'card',
      shippingAddress: {
        address: metadata.shippingAddress || '',
        city: metadata.shippingCity || '',
        state: metadata.shippingState || '',
        zip: metadata.shippingZip || '',
        country: metadata.shippingCountry || '',
      },
      items: items.map((item: any) => ({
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
        paymentIntent,
        orderId: newOrder._id,
        message: 'Payment successful! Your order has been placed.',
      },
    });
  } catch (error) {
    console.error('Error confirming payment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to confirm payment' },
      { status: 500 }
    );
  }
}
