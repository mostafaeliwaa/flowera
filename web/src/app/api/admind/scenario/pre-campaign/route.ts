import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

const MARKETING_SERVICE_URL = process.env.MARKETING_SERVICE_URL || 'https://marketing-service.onrender.com';

// Enum allowlists matching backend PreCampaignInput schema
const VALID_PLATFORMS = ['facebook','instagram','pinterest','twitter','google ads','youtube ads','tiktok ads','snapchat ads','linkedin ads','amazon ads','jumia ads','noon ads','native ads','influencer marketing','other'] as const;
const VALID_INTERESTS = ['health','home','food','fashion','technology'] as const;
const VALID_OBJECTIVES = ['brand awareness','product launch','increase sales','market expansion'] as const;
const VALID_GENDERS = ['female','male','all'] as const;

function pickEnum<T extends string>(value: string | undefined, valid: readonly T[], fallback: T): T {
  const lower = (value || '').toLowerCase().trim() as T;
  return valid.includes(lower) ? lower : fallback;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Call ML Service
    // Map and validate frontend fields against backend PreCampaignInput enum schema
    const externalBody = {
      Platform_Name: pickEnum(body.Platform_Name, VALID_PLATFORMS, 'facebook'),
      interest: pickEnum(body.interest, VALID_INTERESTS, 'technology'),
      Objective: pickEnum(body.Objective, VALID_OBJECTIVES, 'brand awareness'),
      Gender: pickEnum(body.Gender, VALID_GENDERS, 'all'),
      Age_Group: body.Age_Group || '25-34',
      Total_Budget: parseFloat(body.Total_Budget?.toString() || '1000'),
      duration_days: parseInt(body.duration_days?.toString() || '30'),
    };

    console.log('[PreCampaign] Calling ML Service with:', externalBody);
    
    const response = await fetch(`${MARKETING_SERVICE_URL}/recommendation/recommendation/pre-campaign/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(externalBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[PreCampaign] ML Service Error:', response.status, errorText);
      return NextResponse.json(
        { status: 'error', message: `ML Service error: ${errorText}` },
        { status: response.status }
      );
    }

    const mlData = await response.json();
    console.log('[PreCampaign] ML Service Success:', mlData);

    const recommendationText = mlData.recommendation || mlData.result || mlData.prediction || "No recommendation generated.";

    // 2. Save to DB
    const recId = `REC_${Date.now()}`;
    try {
      await query(
        `INSERT INTO public.recommendations 
         (rec_id, campaign_id, recommendation_text, confidence_score, generated_date)
         VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)`,
        [recId, body.campaign_id || 'UNKNOWN', recommendationText, 0.85]
      );
    } catch (dbError) {
      console.error('[PreCampaign] DB Save Error:', dbError);
      // Still return success if we got the recommendation, but log the error
    }

    return NextResponse.json({
      status: 'success',
      recommendation: recommendationText,
      rec_id: recId,
    });
  } catch (error: any) {
    console.error('[PreCampaign] Internal error:', error);
    return NextResponse.json(
      { status: 'error', message: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
