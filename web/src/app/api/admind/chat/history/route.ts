import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const result = await query(`
      SELECT 
        session_id as id, 
        title as filename,
        updated_at as date
      FROM public.chat_sessions
      WHERE client_id = $1
      ORDER BY updated_at DESC
      LIMIT 20
    `, [user.client_id]);

    return NextResponse.json({
      status: 'success',
      history: result.rows
    });
  } catch (error) {
    console.error('Chat history fetch error:', error);
    return NextResponse.json({ status: 'error', message: 'Failed to fetch chat history' }, { status: 500 });
  }
}
