import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      phoneNumber,
      shippingAddress,
      shippingCity,
      shippingState,
      shippingZip,
      shippingCountry,
      // other relevant order details from the frontend
    } = body;

    console.log('Received shipment details:', {
      firstName,
      lastName,
      phoneNumber,
      shippingAddress,
      shippingCity,
      shippingState,
      shippingZip,
      shippingCountry,
    });

    // Here you would typically:
    // 1. Validate the received data.
    // 2. Save the shipping information to your database.
    // 3. Potentially integrate with a third-party shipping API.
    // 4. Update the order status with the shipping details.

    return NextResponse.json({
      success: true,
      message: 'Shipment details received successfully',
      // You might return a shipping confirmation ID or estimated delivery here
    });
  } catch (error: any) {
    console.error('Error processing shipment details:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to process shipment details' },
      { status: 500 }
    );
  }
}
