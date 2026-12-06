import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id;

  try {
    // Get campaign info
    const campaignResult = await query(
      `SELECT c.*, comp.company_name, comp.industry
       FROM public.campaigns c
       JOIN public.company comp ON c.company_id = comp.company_id
       WHERE c.campaign_id = $1`,
      [id]
    );

    if (campaignResult.rowCount === 0) {
      return NextResponse.json(
        { status: 'error', message: 'Campaign not found' },
        { status: 404 }
      );
    }

    const campaign = campaignResult.rows[0];

    // Get platform metrics and KPIs
    const platformsResult = await query(
      `SELECT cp.*, k.*
       FROM public.campaign_platforms cp
       LEFT JOIN public.calculated_kpis k ON cp.platform_record_id = k.platform_record_id
       WHERE cp.campaign_id = $1`,
      [id]
    );

    // Get recommendations
    const recommendationsResult = await query(
      `SELECT * FROM public.recommendations WHERE campaign_id = $1 ORDER BY generated_date DESC`,
      [id]
    );

    return NextResponse.json({
      status: 'success',
      data: {
        ...campaign,
        platforms: platformsResult.rows,
        recommendations: recommendationsResult.rows,
      },
    });
  } catch (error) {
    console.error('Campaign detail fetch error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
