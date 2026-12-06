import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const campaignId = searchParams.get('id');

    if (!campaignId) {
      return NextResponse.json({ error: 'Campaign ID is required' }, { status: 400 });
    }

    // 1. Fetch Campaign and Report info
    const campaignSql = `
      SELECT 
        c.campaign_id,
        c.campaign_name,
        c.objective,
        c.start_date,
        ar.insights_text,
        ar.raw_data
      FROM public.campaigns c
      LEFT JOIN public.analysis_reports ar ON c.campaign_id = ar.campaign_id
      JOIN public.company co ON c.company_id = co.company_id
      WHERE c.campaign_id = $1 AND co.client_id = $2
      ORDER BY ar.generated_date DESC
      LIMIT 1
    `;

    const campaignResult = await query(campaignSql, [campaignId, user.client_id]);

    if (campaignResult.rows.length === 0) {
      return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
    }

    const campaign = campaignResult.rows[0];

    // 2. Fetch Platform Metrics (as backup/fallback if raw_data is missing)
    const platformsSql = `
      SELECT * FROM public.campaign_platforms
      WHERE campaign_id = $1
    `;
    const platformsResult = await query(platformsSql, [campaignId]);

    return NextResponse.json({
      status: 'success',
      data: {
        id: campaign.campaign_id,
        name: campaign.campaign_name,
        objective: campaign.objective,
        date: campaign.start_date,
        insights: campaign.insights_text,
        raw_data: campaign.raw_data, // This is the full JSON for the dashboard
        platforms: platformsResult.rows
      }
    });
  } catch (error) {
    console.error('Analysis detail fetch error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
