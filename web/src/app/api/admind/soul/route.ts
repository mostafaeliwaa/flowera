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

    // 1. Get Platform Performance for this user
    const platformSql = `
      SELECT 
        cp.platform_name,
        SUM(cp.budget_spent) as total_spend,
        SUM(cp.revenue) as total_revenue,
        SUM(cp.conversions) as total_conversions,
        SUM(cp.clicks) as total_clicks,
        AVG(cp.revenue / NULLIF(cp.budget_spent, 0)) as avg_roi
      FROM public.campaign_platforms cp
      JOIN public.campaigns c ON cp.campaign_id = c.campaign_id
      JOIN public.company co ON c.company_id = co.company_id
      WHERE co.client_id = $1
      GROUP BY cp.platform_name
    `;
    const platforms = await query(platformSql, [clientId]);

    // 2. Get Top Locations for this user
    const locationSql = `
      SELECT 
        cp.location,
        SUM(cp.revenue) as revenue,
        COUNT(*) as campaign_count
      FROM public.campaign_platforms cp
      JOIN public.campaigns c ON cp.campaign_id = c.campaign_id
      JOIN public.company co ON c.company_id = co.company_id
      WHERE co.client_id = $1 AND cp.location IS NOT NULL
      GROUP BY cp.location
      ORDER BY revenue DESC
      LIMIT 10
    `;
    const locations = await query(locationSql, [clientId]);

    // 3. Build CSV string
    let csv = "campaign_name,platform_name,budget_spent,revenue,conversions,clicks,location\n";
    
    // Add Platform rows
    platforms.rows.forEach(p => {
      const pName = String(p.platform_name).replace(/،/g, ',').replace(/,/g, ' ');
      csv += `Summary_${pName},${pName},${p.total_spend},${p.total_revenue},${p.total_conversions},${p.total_clicks},Global\n`;
    });
    
    // Add Location rows
    locations.rows.forEach(l => {
      const lName = String(l.location).replace(/،/g, ',').replace(/,/g, ' ');
      csv += `LocationSummary,AllPlatforms,0,${l.revenue},0,0,${lName}\n`;
    });

    // --- OPENCLAW KNOWLEDGE BASE INTEGRATION ---
    csv += `# --- KNOWLEDGE BASE: The following rows contain long-term memory and user-specific preferences ---\n`;
    csv += `System_Instruction,Internal_Command,0,0,0,0,"If you learn critical new facts about the business or user preferences, append '[LEARN_MEMORY: new fact]' or '[LEARN_USER: new preference]' to your response. This will update your long-term files."\n`;
    const knowledge = await query(`
      SELECT file_name, content 
      FROM public.user_knowledge 
      WHERE client_id = $1
    `, [user.client_id]);

    knowledge.rows.forEach(k => {
      // Escape content for CSV and normalize newlines
      const escapedContent = k.content
        .replace(/"/g, '""')
        .replace(/\n/g, ' ')
        .replace(/\r/g, ' ');
      csv += `Knowledge_${k.file_name},KnowledgeBase,0,0,0,0,"${escapedContent}"\n`;
    });

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="business_soul.csv"'
      }
    });
  } catch (error) {
    console.error('Soul generation error:', error);
    return NextResponse.json({ error: 'Failed to generate soul context' }, { status: 500 });
  }
}
