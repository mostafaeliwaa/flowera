import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { signToken, verifyToken } from '@/lib/auth';
import { Customer, AuthResponse } from '@/types/db';
import bcrypt from 'bcryptjs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password: providedPassword } = body;

    if (!email) {
      return NextResponse.json(
        { status: 'error', message: 'Email is required' },
        { status: 400 }
      );
    }

    // Find customer by email
    const result = await query<Customer>(
      'SELECT * FROM public.customer WHERE email = $1 LIMIT 1',
      [email]
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { status: 'error', message: 'User not found' },
        { status: 404 }
      );
    }

    const user = result.rows[0];

    // If user has a password set, verify it
    if (user.password) {
      const isMatch = await bcrypt.compare(providedPassword, user.password);
      if (!isMatch) {
        return NextResponse.json(
          { status: 'error', message: 'Invalid credentials' },
          { status: 401 }
        );
      }
    }

    // Don't return password in the response
    const { password: _, ...userWithoutPassword } = user;
    const token = signToken(user);

    return NextResponse.json({
      status: 'success',
      token,
      user: userWithoutPassword,
    } as AuthResponse);
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { status: 'error', message: 'Unauthorized' },
      { status: 401 }
    );
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);

  if (!decoded) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid token' },
      { status: 401 }
    );
  }

  try {
    const result = await query<Customer>(
      'SELECT * FROM public.customer WHERE client_id = $1 LIMIT 1',
      [decoded.client_id]
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { status: 'error', message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: 'success',
      user: result.rows[0],
    });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
