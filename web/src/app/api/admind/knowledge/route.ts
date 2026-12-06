import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const result = await query(`
      SELECT file_name, content, updated_at
      FROM public.user_knowledge
      WHERE client_id = $1
      ORDER BY file_name ASC
    `, [user.client_id]);

    console.log('Knowledge Fetch for:', user.client_id, 'Found:', result.rows.length);

    let files = result.rows;
    
    // Seed default files if missing
    if (files.length === 0) {
      console.log('Seeding default knowledge files for:', user.client_id);
      const defaults = [
        { file_name: 'MEMORY.md', content: '# Business Memory\nThis file stores long-term facts about your business, past campaigns, and overall strategy.', updated_at: new Date().toISOString() },
        { file_name: 'USER.md', content: '# User Preferences\nThis file stores information about you (Saif), your communication style, and specific goals.', updated_at: new Date().toISOString() }
      ];
      
      // Auto-save these defaults
      for (const f of defaults) {
        await query(`
          INSERT INTO public.user_knowledge (client_id, file_name, content)
          VALUES ($1, $2, $3)
          ON CONFLICT (client_id, file_name) DO NOTHING
        `, [user.client_id, f.file_name, f.content]);
      }
      files = defaults;
    }

    return NextResponse.json({
      status: 'success',
      knowledge: files
    });
  } catch (error) {
    console.error('Knowledge fetch error:', error);
    return NextResponse.json({ status: 'error', message: 'Failed to fetch knowledge' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { file_name, content } = await req.json();

    if (!file_name || content === undefined) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    await query(`
      INSERT INTO public.user_knowledge (client_id, file_name, content, updated_at)
      VALUES ($1, $2, $3, CURRENT_TIMESTAMP)
      ON CONFLICT (client_id, file_name) 
      DO UPDATE SET content = EXCLUDED.content, updated_at = CURRENT_TIMESTAMP
    `, [user.client_id, file_name, content]);

    return NextResponse.json({
      status: 'success',
      message: `${file_name} updated successfully`
    });
  } catch (error) {
    console.error('Knowledge update error:', error);
    return NextResponse.json({ status: 'error', message: 'Failed to update knowledge' }, { status: 500 });
  }
}
