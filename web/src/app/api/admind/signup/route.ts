import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { signToken } from '@/lib/auth';
import bcrypt from 'bcryptjs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!email || !password || !name) {
      return NextResponse.json(
        { status: 'error', message: 'Name, email and password are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existing = await query(
      'SELECT * FROM public.customer WHERE email = $1 LIMIT 1',
      [email]
    );

    if (existing.rowCount && existing.rowCount > 0) {
      return NextResponse.json(
        { status: 'error', message: 'User already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const clientId = crypto.randomUUID();

    // 1. Create user
    const result = await query(
      'INSERT INTO public.customer (client_id, name, email, password) VALUES ($1, $2, $3, $4) RETURNING *',
      [clientId, name, email, hashedPassword]
    );

    const user = result.rows[0];

    // 2. Initialize Knowledge Base for Dr. Mind
    try {
      await query(`
        INSERT INTO public.user_knowledge (client_id, file_name, content)
        VALUES 
          ($1, 'MEMORY.md', '# Agent Memory\n- Account created: ' || CURRENT_TIMESTAMP),
          ($1, 'USER.md', '# User Preferences\n- Name: ' || $2)
      `, [clientId, name]);
    } catch (knowledgeErr) {
      console.error('Failed to initialize user knowledge:', knowledgeErr);
    }

    const { password: _, ...userWithoutPassword } = user;
    const token = signToken(user);

    return NextResponse.json({
      status: 'success',
      token,
      user: userWithoutPassword,
    });
  } catch (error: any) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { status: 'error', message: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
