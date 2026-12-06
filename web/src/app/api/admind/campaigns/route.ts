import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const search = searchParams.get('search') || '';
  const companyId = searchParams.get('company_id');
  const offset = (page - 1) * limit;

  try {
    let sql = `
      SELECT c.*, comp.company_name, 
             COALESCE(SUM(cp.budget_spent), 0) as actual_spend,
             COALESCE(SUM(cp.revenue), 0) as total_revenue
      FROM public.campaigns c
      JOIN public.company comp ON c.company_id = comp.company_id
      LEFT JOIN public.campaign_platforms cp ON c.campaign_id = cp.campaign_id
    `;
    
    const params: any[] = [];
    const conditions: string[] = [];

    if (search) {
      params.push(`%${search}%`);
      conditions.push(`c.campaign_name ILIKE $${params.length}`);
    }

    if (companyId) {
      params.push(companyId);
      conditions.push(`c.company_id = $${params.length}`);
    }

    if (conditions.length > 0) {
      sql += ` WHERE ` + conditions.join(' AND ');
    }

    sql += ` GROUP BY c.campaign_id, comp.company_name`;
    sql += ` ORDER BY c.start_date DESC NULLS LAST`;
    
    // Count total for pagination
    const countSql = `SELECT COUNT(*) FROM (${sql}) as count_table`;
    const countResult = await query(countSql, params);
    const total = parseInt(countResult.rows[0].count);

    // Add limit and offset
    params.push(limit, offset);
    sql += ` LIMIT $${params.length - 1} OFFSET $${params.length}`;
    
    const result = await query(sql, params);

    return NextResponse.json({
      status: 'success',
      data: result.rows,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Campaigns fetch error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
