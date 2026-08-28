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
    const discount = await client.fetch(
      `*[_type == "discount" && _id == $id][0]`,
      { id }
    );

    if (!discount) {
      return NextResponse.json({ success: false, error: 'Discount code not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: discount });
  } catch (error: unknown) {
    console.error('Error fetching discount code:', error);
    const message = error instanceof Error ? error.message : 'Failed to fetch discount code';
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
    const { code, type, value, minOrderAmount, expirationDate, usageLimit, isActive } = body;

    // Basic validation
    if (!code || !type || value === undefined) {
      return NextResponse.json({ success: false, error: 'Missing required discount fields' }, { status: 400 });
    }

    const updatedDiscount = await writeClient
      .patch(id)
      .set({
        code,
        type,
        value,
        minOrderAmount: minOrderAmount || undefined,
        expirationDate: expirationDate || undefined,
        usageLimit: usageLimit || undefined,
        isActive,
      })
      .commit();

    return NextResponse.json({ success: true, data: updatedDiscount });
  } catch (error: unknown) {
    console.error('Error updating discount code:', error);
    const message = error instanceof Error ? error.message : 'Failed to update discount code';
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

    return NextResponse.json({ success: true, message: 'Discount code deleted successfully' });
  } catch (error: unknown) {
    console.error('Error deleting discount code:', error);
    const message = error instanceof Error ? error.message : 'Failed to delete discount code';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
