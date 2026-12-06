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

    // 1. Total high-level stats (filtered by user)
    const statsSql = `
      SELECT 
        COALESCE(SUM(cp.budget_spent), 0) as total_spend,
        COALESCE(SUM(cp.revenue), 0) as total_revenue,
        COALESCE(SUM(cp.conversions), 0) as total_conversions,
        COALESCE(SUM(cp.clicks), 0) as total_clicks
      FROM public.campaign_platforms cp
      JOIN public.campaigns c ON cp.campaign_id = c.campaign_id
      JOIN public.company co ON c.company_id = co.company_id
      WHERE co.client_id = $1
    `;
    const statsResult = await query(statsSql, [clientId]);
    const stats = statsResult.rows[0];

    // 2. Platform breakdown (filtered by user)
    const platformSql = `
      SELECT 
        cp.platform_name,
        SUM(cp.budget_spent) as spend,
        SUM(cp.revenue) as revenue,
        SUM(cp.conversions) as conversions
      FROM public.campaign_platforms cp
      JOIN public.campaigns c ON cp.campaign_id = c.campaign_id
      JOIN public.company co ON c.company_id = co.company_id
      WHERE co.client_id = $1
      GROUP BY cp.platform_name
      ORDER BY spend DESC
    `;
    const platformResult = await query(platformSql, [clientId]);

    // 3. Top performing campaigns (filtered by user)
    const topCampaignsSql = `
      SELECT 
        c.campaign_name,
        SUM(cp.revenue) as revenue,
        SUM(cp.budget_spent) as spend,
        (SUM(cp.revenue) / NULLIF(SUM(cp.budget_spent), 0)) as roi
      FROM public.campaigns c
      JOIN public.campaign_platforms cp ON c.campaign_id = cp.campaign_id
      JOIN public.company co ON c.company_id = co.company_id
      WHERE co.client_id = $1
      GROUP BY c.campaign_id, c.campaign_name
      ORDER BY revenue DESC
      LIMIT 5
    `;
    const topCampaignsResult = await query(topCampaignsSql, [clientId]);

    // 4. Monthly trends (filtered by user)
    const trendsSql = `
      SELECT 
        TO_CHAR(cp.start_date, 'Mon YYYY') as month,
        SUM(cp.budget_spent) as spend,
        SUM(cp.revenue) as revenue
      FROM public.campaign_platforms cp
      JOIN public.campaigns c ON cp.campaign_id = c.campaign_id
      JOIN public.company co ON c.company_id = co.company_id
      WHERE co.client_id = $1 AND cp.start_date IS NOT NULL
      GROUP BY month, DATE_TRUNC('month', cp.start_date)
      ORDER BY DATE_TRUNC('month', cp.start_date) DESC
      LIMIT 6
    `;
    const trendsResult = await query(trendsSql, [clientId]);

    // 5. Location breakdown (filtered by user)
    const locationSql = `
      SELECT 
        cp.location,
        SUM(cp.revenue) as revenue,
        (SUM(cp.revenue) / NULLIF(SUM(cp.budget_spent), 0)) as roi
      FROM public.campaign_platforms cp
      JOIN public.campaigns c ON cp.campaign_id = c.campaign_id
      JOIN public.company co ON c.company_id = co.company_id
      WHERE co.client_id = $1 AND cp.location IS NOT NULL
      GROUP BY cp.location
      ORDER BY revenue DESC
      LIMIT 5
    `;
    const locationResult = await query(locationSql, [clientId]);

    return NextResponse.json({
      status: 'success',
      data: {
        stats: {
          total_spend: stats.total_spend,
          total_revenue: stats.total_revenue,
          total_conversions: stats.total_conversions,
          total_clicks: stats.total_clicks,
          roi: stats.total_spend > 0 ? ((stats.total_revenue - stats.total_spend) / stats.total_spend * 100) : 0
        },
        platforms: platformResult.rows,
        trends: trendsResult.rows
      }
    });
  } catch (error) {
    console.error('Dashboard fetch error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
