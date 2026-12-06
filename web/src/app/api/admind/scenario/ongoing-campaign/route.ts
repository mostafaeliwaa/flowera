import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';
import { jsonToCSV } from '@/lib/csv-utils';

const MARKETING_SERVICE_URL = process.env.MARKETING_SERVICE_URL || 'https://marketing-service.onrender.com';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const campaignId = formData.get('campaign_id') as string;
    const companyName = formData.get('company_name') as string | null;

    if (!file) {
      return NextResponse.json({ status: 'error', message: 'No file provided' }, { status: 400 });
    }

    // 1. Skip Cleaning - Go Direct for speed in Ongoing Optimization
    const recFormData = new FormData();
    recFormData.append('file', file);

    const recResponse = await fetch(`${MARKETING_SERVICE_URL}/recommendation/recommendation/in-flight/upload?explain_inflight_summary=true`, {
      method: 'POST',
      body: recFormData,
    });

    if (!recResponse.ok) {
      const errText = await recResponse.text();
      return NextResponse.json({ status: 'error', message: `Recommendation engine failed: ${errText}` }, { status: 500 });
    }

    const recData = await recResponse.json();
    const finalSummary = recData.inflight_summary || recData.driver_summary || "Optimization successful.";

    // 2. Local Parsing for History Persistence (Direct Mode)
    let rows: any[] = [];
    try {
        const text = await file.text();
        const lines = text.split('\n').filter(l => l.trim());
        const headers = lines[0].split(',').map(h => h.trim());
        rows = lines.slice(1).map(line => {
            const values = line.split(',').map(v => v.trim());
            const obj: any = {};
            headers.forEach((h, i) => obj[h] = values[i]);
            return obj;
        });
    } catch (e) {
        console.warn("Failed to parse CSV for history:", e);
    }

    // 3. PERSISTENCE: Save to Global History (Database)
    try {
        const user = getAuthUser(req);
        if (user) {
            const companyResult = await query(
                'SELECT company_id FROM public.company WHERE client_id = $1 LIMIT 1',
                [user.client_id]
            );
            const companyId = companyResult.rows[0]?.company_id;

            if (companyId) {
                const newCampaignId = campaignId || `CAMP_${Date.now()}`;
                
                // A. Ensure Campaign exists
                await query(
                    `INSERT INTO public.campaigns (campaign_id, company_id, campaign_name, objective, start_date)
                     VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
                     ON CONFLICT (campaign_id) DO NOTHING`,
                    [newCampaignId, companyId, file.name.replace('.csv', ''), 'Ongoing Optimization']
                );

                // B. Save AI Report/Summary + Raw Data
                await query(
                    `INSERT INTO public.analysis_reports (report_id, campaign_id, insights_text, generated_date, raw_data)
                     VALUES ($1, $2, $3, CURRENT_TIMESTAMP, $4)`,
                    [`REP_${Date.now()}`, newCampaignId, finalSummary, JSON.stringify(rows)]
                );

                // C. Save Platform Metrics (All rows)
                for (const row of rows) {
                    await query(
                        `INSERT INTO public.campaign_platforms (
                            platform_record_id, campaign_id, platform_name, 
                            budget_spent, revenue, clicks, conversions, impressions,
                            location, gender, age_group, language, status
                        )
                         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
                         ON CONFLICT DO NOTHING`,
                        [
                            `PLAT_${Math.random().toString(36).substr(2, 9)}`, 
                            newCampaignId, 
                            row.platform_name || row.Platform || 'Active Ads', 
                            parseFloat(row.spend || row.Spend || row.budget_spent || 0), 
                            parseFloat(row.revenue || row.Revenue || 0), 
                            parseInt(row.clicks || row.Clicks || 0), 
                            parseInt(row.conversions || row.Conversions || 0),
                            parseInt(row.impressions || row.Impressions || 0),
                            row.location || row.Location || 'Global',
                            row.gender || row.Gender || 'All',
                            row.age_group || row.Age_Group || 'Unknown',
                            row.language || row.Language || 'English',
                            row.status || row.Status || 'Active'
                        ]
                    );
                }
            }
        }
    } catch (dbErr) {
        console.error('Failed to persist ongoing optimization:', dbErr);
    }

    return NextResponse.json({
      status: 'success',
      cleaned_data: rows,
      recommendations: recData.results || recData,
      LLM_Summary: finalSummary,
    });
  } catch (error) {
    console.error('Ongoing campaign error:', error);
    return NextResponse.json({ status: 'error', message: 'Internal server error' }, { status: 500 });
  }
}
