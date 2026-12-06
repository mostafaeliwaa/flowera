import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const clientId = user.client_id;

    // Fetch all campaigns and their linked analysis reports for this user
    const sql = `
      SELECT 
        c.campaign_id,
        c.campaign_name,
        c.objective,
        COALESCE(MAX(cp.status), 'Completed') as status,
        c.start_date as analysis_date,
        ar.report_id,
        ar.insights_text,
        COALESCE(SUM(cp.budget_spent), 0) as total_spend,
        COALESCE(SUM(cp.revenue), 0) as total_revenue,
        COUNT(cp.platform_record_id) as platform_count
      FROM public.campaigns c
      JOIN public.company co ON c.company_id = co.company_id
      LEFT JOIN public.analysis_reports ar ON c.campaign_id = ar.campaign_id
      LEFT JOIN public.campaign_platforms cp ON c.campaign_id = cp.campaign_id
      WHERE co.client_id = $1
      GROUP BY c.campaign_id, ar.report_id
      ORDER BY c.start_date DESC
      LIMIT 50
    `;

    const result = await query(sql, [clientId]);

    return NextResponse.json({
      status: 'success',
      history: result.rows.map(row => ({
        id: row.campaign_id,
        name: row.campaign_name || 'Unnamed Analysis',
        type: row.objective === 'Post-Campaign Analysis' ? 'post' : 'ongoing',
        status: row.status,
        date: row.analysis_date,
        summary: row.insights_text ? row.insights_text.substring(0, 150) + '...' : 'No summary available.',
        full_insights: row.insights_text,
        metrics: {
          spend: parseFloat(row.total_spend),
          revenue: parseFloat(row.total_revenue),
          roi: row.total_spend > 0 ? (row.total_revenue / row.total_spend).toFixed(2) : '0.00'
        }
      }))
    });
  } catch (error) {
    console.error('Analysis history fetch error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
