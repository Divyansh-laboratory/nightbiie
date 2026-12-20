import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, role, businessName, location, website, hp_token } = body;

    // Honeypot check for spam bots
    if (hp_token) {
      return NextResponse.json({ success: true, message: 'Thank you for joining.' }, { status: 200 });
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ success: false, error: 'Valid email is required.' }, { status: 400 });
    }

    if (!role || !['customer', 'bakery'].includes(role)) {
      return NextResponse.json({ success: false, error: 'Please select a valid role.' }, { status: 400 });
    }

    // Here you would normally integrate with Google Sheets, Resend, or Formspree.
    // For the NightBite pilot landing page, we securely log the waitlist submission.
    console.log('New Waitlist Submission:', {
      email,
      role,
      businessName: businessName || null,
      location: location || 'Ghaziabad',
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: 'Successfully joined the NightBite pilot waitlist.',
    });
  } catch (error) {
    console.error('Waitlist submission error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}
