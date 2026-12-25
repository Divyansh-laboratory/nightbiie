import { NextResponse } from 'next/server';

/**
 * Public waitlist endpoint.
 *
 * Validation rules (all server-side — the client form is untrusted):
 * - Body must be JSON, under MAX_BODY_BYTES.
 * - `role` must be one of the whitelisted roles.
 * - `customer` requires a syntactically valid email.
 * - `bakery` requires a business name and a contact (WhatsApp) number.
 * - Every field is trimmed and length-capped before use.
 *
 * Pilot submissions currently go to server logs only.
 */

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
 * NOTE: submissions are validated and logged only — nothing is persisted yet.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 8 * 1024;

const LIMITS = {
  email: 254,
  name: 100,
  businessName: 120,
  location: 120,
} as const;

const ROLES = ['customer', 'bakery'] as const;
type Role = (typeof ROLES)[number];

function clean(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

function badRequest(error: string) {
  return NextResponse.json({ success: false, error }, { status: 400 });
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get('origin');
    if (origin && origin !== new URL(request.url).origin) {
      return NextResponse.json({ success: false, error: 'Invalid origin.' }, { status: 403 });
    }
    if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return NextResponse.json({ success: false, error: 'JSON required.' }, { status: 415 });
    }
    const raw = await request.text();

    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: 'Request is too large.' },
        { status: 413 },
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return badRequest('Invalid request.');
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return badRequest('Invalid request.');
    }

    const body = parsed as Record<string, unknown>;

    // Honeypot: a hidden field only a bot would fill. Accept every key name the
    // client forms have used so the trap never silently stops working.
    const trap = body.hp_token ?? body.website ?? body.honeypot;
    if (typeof trap === 'string' && trap.trim() !== '') {
      return NextResponse.json(
        { success: true, message: 'Thank you for joining.' },
        { status: 200 },
      );
    }

    const role = clean(body.role, 20).toLowerCase();
    if (!ROLES.includes(role as Role)) {
      return badRequest('Please select a valid role.');
    }

    const email = clean(body.email, LIMITS.email);
    if (typeof body.name === 'string' && body.name.trim().length > LIMITS.name) {
      return badRequest('Please shorten your name.');
    const raw = await request.text();

    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: 'Request is too large.' },
        { status: 413 },
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return badRequest('Invalid request.');
    }
    const businessName = clean(body.businessName, LIMITS.businessName);
    const location = clean(body.location, LIMITS.location);

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return badRequest('Invalid request.');
    }

    const body = parsed as Record<string, unknown>;

    // Honeypot: a hidden field only a bot would fill. Accept every key name the
    // client forms have used so the trap never silently stops working.
    const trap = body.hp_token ?? body.website ?? body.honeypot;
    if (typeof trap === 'string' && trap.trim() !== '') {
      return NextResponse.json(
        { success: true, message: 'Thank you for joining.' },
        { status: 200 },
      );
    }

    const role = clean(body.role, 20).toLowerCase();
    if (!ROLES.includes(role as Role)) {
      return badRequest('Please select a valid role.');
    }

    const email = clean(body.email, LIMITS.email);
    const name = clean(body.name, LIMITS.name);
    const businessName = clean(body.businessName, LIMITS.businessName);
    const location = clean(body.location, LIMITS.location);

    if (role === 'customer') {
      if (!EMAIL_RE.test(email)) {
        return badRequest('A valid email address is required.');
      }
    } else {
      // Bakery applicants reach us on WhatsApp, so email is optional for them —
      // but a business name and a contact number are required.
      if (!businessName) {
        return badRequest('Bakery name is required.');
      }
      if (!location) {
        return badRequest('A contact number is required.');
      }
      if (email && !EMAIL_RE.test(email)) {
        return badRequest('Please check the email address.');
      }
    }

    // Here you would normally integrate with Google Sheets, Resend, or Formspree.
    // For the NightBite pilot landing page, we securely log the waitlist submission.
    console.log('New Waitlist Submission:', {
      email: email || null,
      role,
      name: name || null,
      businessName: businessName || null,
      location: location || null,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you — you are on the pilot waitlist.',
    });
  } catch (error) {
    console.error('Waitlist submission error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error.' },
      { status: 500 },
    );
  }
}
