import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('session_id');

    if (!sessionId) return NextResponse.json({ error: 'Session ID required' }, { status: 400 });

    // Fetch messages for this session, ensuring it belongs to the user
    const result = await query(`
      SELECT m.role, m.content, m.timestamp
      FROM public.chat_messages m
      JOIN public.chat_sessions s ON m.session_id = s.session_id
      WHERE s.session_id = $1 AND s.client_id = $2
      ORDER BY m.timestamp ASC
    `, [sessionId, user.client_id]);

    return NextResponse.json({
      status: 'success',
      history: result.rows
    });
  } catch (error) {
    console.error('Session load error:', error);
    return NextResponse.json({ status: 'error', message: 'Failed to load session' }, { status: 500 });
  }
}
