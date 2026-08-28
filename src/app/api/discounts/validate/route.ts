import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';

export async function POST(request: NextRequest) {
  try {
    const { code, orderTotal } = await request.json();

    if (!code) {
      return NextResponse.json(
        { success: false, error: 'Discount code is required' },
        { status: 400 }
      );
    }

    const discount = await client.fetch(
      groq`*[_type == "discount" && code == $code][0]`,
      { code: code.toUpperCase() }
    );

    if (!discount) {
      return NextResponse.json(
        { success: false, error: 'Invalid discount code' },
        { status: 404 }
      );
    }

    if (!discount.isActive) {
      return NextResponse.json(
        { success: false, error: 'This discount code is no longer active' },
        { status: 400 }
      );
    }

    if (discount.expirationDate && new Date(discount.expirationDate) < new Date()) {
      return NextResponse.json(
        { success: false, error: 'This discount code has expired' },
        { status: 400 }
      );
    }

    if (discount.usageLimit && discount.usedCount >= discount.usageLimit) {
      return NextResponse.json(
        { success: false, error: 'This discount code has reached its usage limit' },
        { status: 400 }
      );
    }

    if (discount.minOrderAmount && orderTotal < discount.minOrderAmount) {
      return NextResponse.json(
        { success: false, error: `Minimum order of $${discount.minOrderAmount} required` },
        { status: 400 }
      );
    }

    // Calculate discount amount
    let discountAmount = 0;
    if (discount.type === 'percentage') {
      discountAmount = (orderTotal * discount.value) / 100;
    } else if (discount.type === 'fixed') {
      discountAmount = Math.min(discount.value, orderTotal);
    }
    // free_shipping doesn't reduce price, just removes shipping cost

    return NextResponse.json({
      success: true,
      data: {
        code: discount.code,
        type: discount.type,
        value: discount.value,
        discountAmount: Math.round(discountAmount * 100) / 100,
      },
    });
  } catch (error) {
    console.error('Error validating discount:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to validate discount code' },
      { status: 500 }
    );
  }
}
