import crypto from 'crypto';

import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const TOTP_WINDOW = 1; // allow +/- 1 time step
const TOTP_STEP_SECONDS = 30;

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

async function requireAuthCookie() {
  const cookieStore = await cookies();
  const token = cookieStore.get('authToken')?.value;

  if (!token) {
    return null;
  }

  return token;
}

function generateBase32Secret(length = 16): string {
  let secret = '';
  for (let i = 0; i < length; i += 1) {
    const idx = crypto.randomInt(0, BASE32_ALPHABET.length);
    secret += BASE32_ALPHABET[idx];
  }
  return secret;
}

function base32ToBuffer(secret: string): Buffer {
  const cleaned = secret.replace(/=+$/u, '').toUpperCase();
  let bits = '';

  for (const char of cleaned) {
    const val = BASE32_ALPHABET.indexOf(char);
    if (val === -1) continue;
    bits += val.toString(2).padStart(5, '0');
  }

  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    const byte = bits.slice(i, i + 8);
    bytes.push(parseInt(byte, 2));
  }

  return Buffer.from(bytes);
}

function hotp(secretBuf: Buffer, counter: number): string {
  const counterBuf = Buffer.alloc(8);
  counterBuf.writeBigUInt64BE(BigInt(counter));

  const hmac = crypto.createHmac('sha1', secretBuf).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1] & 0xf;

  const code =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const otp = code % 1_000_000;
  return otp.toString().padStart(6, '0');
}

function verifyTOTP(secret: string, token: string): boolean {
  if (!token || token.length !== 6) return false;

  const now = Date.now();
  const counter = Math.floor(now / 1000 / TOTP_STEP_SECONDS);
  const secretBuf = base32ToBuffer(secret);

  for (let offset = -TOTP_WINDOW; offset <= TOTP_WINDOW; offset += 1) {
    const expected = hotp(secretBuf, counter + offset);
    if (expected === token) {
      return true;
    }
  }

  return false;
}

export async function POST(request: Request) {
  try {
    const token = await requireAuthCookie();
    if (!token) {
      return NextResponse.json({ message: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const { label } = body as { label?: string };

    const secret = generateBase32Secret(16);
    const accountLabel = encodeURIComponent(label || 'Winalia account');
    const issuer = encodeURIComponent('Winalia');

    const otpauthUrl = `otpauth://totp/${issuer}:${accountLabel}?secret=${secret}&issuer=${issuer}&period=${TOTP_STEP_SECONDS}&digits=6`;

    return NextResponse.json({ secret, otpauthUrl });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in POST /api/user/2fa/setup', error);
    return NextResponse.json({ message: 'Failed to create 2FA setup' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const token = await requireAuthCookie();
    if (!token) {
      return NextResponse.json({ message: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const secret = searchParams.get('secret') || '';
    const code = searchParams.get('code') || '';

    if (!secret) {
      return NextResponse.json({ message: 'Missing secret' }, { status: 400 });
    }

    if (!code) {
      return NextResponse.json({ message: 'Missing verification code' }, { status: 400 });
    }

    const valid = verifyTOTP(secret, code);
    return NextResponse.json({ valid });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in GET /api/user/2fa/setup', error);
    return NextResponse.json({ message: 'Failed to verify 2FA code' }, { status: 500 });
  }
}