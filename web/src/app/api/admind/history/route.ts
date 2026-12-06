import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const result = await query(`
      SELECT c.campaign_id as id, c.campaign_name as filename, c.objective, 
             comp.company_name as type, c.start_date as timestamp,
             'Completed' as status
      FROM public.campaigns c
      JOIN public.company comp ON c.company_id = comp.company_id
      WHERE comp.client_id = $1
      ORDER BY c.start_date DESC NULLS LAST
      LIMIT 20
    `, [user.client_id]);

    return NextResponse.json({
      status: 'success',
      history: result.rows,
    });
  } catch (error) {
    console.error('History fetch error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
