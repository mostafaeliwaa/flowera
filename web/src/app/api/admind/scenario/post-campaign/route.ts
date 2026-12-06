import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';
import { jsonToCSV } from '@/lib/csv-utils';

const MARKETING_SERVICE_URL = process.env.MARKETING_SERVICE_URL || 'https://marketing-service.onrender.com';

export async function POST(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const userId = user?.client_id || formData.get('user_id') as string;
    const companyName = formData.get('company_name') as string || 'Default Company';

    if (!file) {
      return NextResponse.json({ status: 'error', message: 'No file provided' }, { status: 400 });
    }

    // 1. Clean Data via ML Service
    const cleanFormData = new FormData();
    cleanFormData.append('file', file);
    
    const cleanUrl = new URL(`${MARKETING_SERVICE_URL}/auto-clean/clean-data`);
    cleanUrl.searchParams.append('user_id', userId || '');
    cleanUrl.searchParams.append('company_name', companyName || '');

    let rows;
    try {
      const cleanResponse = await fetch(cleanUrl.toString(), {
        method: 'POST',
        body: cleanFormData,
      });

      if (!cleanResponse.ok) {
        throw new Error(await cleanResponse.text());
      }
      const cleanedData = await cleanResponse.json();
      rows = cleanedData.data || cleanedData;
    } catch (cleanErr) {
      console.warn('[PostCampaign] Cleaning failed, falling back to raw data:', cleanErr);
      const text = await file.text();
      rows = text.split('\n').filter(line => line.trim()).map(line => ({ raw: line }));
    }
    
    // 2. Convert to CSV Blob
    const csvBlob = jsonToCSV(rows);

    // 3. Get recommendations using the CLEANED CSV
    const recFormData = new FormData();
    recFormData.append('file', new File([csvBlob], 'cleaned_data.csv', { type: 'text/csv' }));

    // Adding explain_failed_summary=true for more detailed insights
    const recResponse = await fetch(`${MARKETING_SERVICE_URL}/recommendation/recommendation/post-campaign/upload?explain_failed_summary=true`, {
      method: 'POST',
      body: recFormData,
    });

    if (!recResponse.ok) {
      const errText = await recResponse.text();
      return NextResponse.json({ status: 'error', message: `Recommendation engine failed: ${errText}` }, { status: 500 });
    }

    const recData = await recResponse.json();
    const finalSummary = recData.driver_summary || recData.failed_summary || "Analysis completed successfully.";

    // 4. PERSISTENCE: Save to Global History (Database)
    try {
      if (user) {
        // Find user's company
        const companyResult = await query(
          'SELECT company_id FROM public.company WHERE client_id = $1 LIMIT 1',
          [user.client_id]
        );
        const companyId = companyResult.rows[0]?.company_id;

        if (companyId) {
          const newCampaignId = `CAMP_${Date.now()}`;
          const campaignName = file.name.replace('.csv', '') || 'Manual Analysis';
          
          // A. Create Campaign
          await query(
            `INSERT INTO public.campaigns (campaign_id, company_id, campaign_name, objective, start_date)
             VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)`,
            [newCampaignId, companyId, campaignName, 'Post-Campaign Analysis']
          );

          // B. Save AI Report + Full Raw Data
          await query(
            `INSERT INTO public.analysis_reports (report_id, campaign_id, insights_text, generated_date, raw_data)
             VALUES ($1, $2, $3, CURRENT_TIMESTAMP, $4)`,
            [`REP_${Date.now()}`, newCampaignId, finalSummary, JSON.stringify(rows)]
          );

          // C. Save Platform Metrics (All rows for precise history charts)
          for (const row of rows) {
            await query(
              `INSERT INTO public.campaign_platforms (
                platform_record_id, campaign_id, platform_name, 
                budget_spent, revenue, clicks, conversions, impressions,
                location, gender, age_group, language, status
              )
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
              [
                `PLAT_${Math.random().toString(36).substr(2, 9)}`, 
                newCampaignId, 
                row.platform_name || row.Platform || 'Social', 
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
      console.error('Failed to persist post-campaign analysis:', dbErr);
    }

    return NextResponse.json({
      status: 'success',
      Cleaned_data: rows,
      recommendation_resulets: recData.results || recData,
      LLM_Summary: finalSummary,
      user_id: userId,
    });
  } catch (error) {
    console.error('Post campaign error:', error);
    return NextResponse.json({ status: 'error', message: 'Internal server error' }, { status: 500 });
  }
}
