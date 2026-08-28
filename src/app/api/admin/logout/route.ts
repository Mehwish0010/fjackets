import { NextResponse } from 'next/server';
import { clearToken } from '@/lib/adminAuth';
import { cookies } from 'next/headers';

export async function POST() {
  try {
    const response = new NextResponse(JSON.stringify({ success: true, message: 'Logged out successfully' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

    const clearCookieOptions = clearToken();
    (await cookies()).set(clearCookieOptions.name, clearCookieOptions.value, clearCookieOptions.options);

    return response;
  } catch (error) {
    console.error('Error during logout:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to logout' },
      { status: 500 }
    );
  }
}
