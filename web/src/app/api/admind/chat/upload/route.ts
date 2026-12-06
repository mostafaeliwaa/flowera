import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/serverAuth';
import { jsonToCSV } from '@/lib/csv-utils';

const MARKETING_SERVICE_URL = process.env.MARKETING_SERVICE_URL || 'https://marketing-service.onrender.com';

export async function POST(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    const userId = user?.client_id || 'anonymous_user';
    
    const formData = await req.formData();
    
    // We expect a 'file' field
    const file = formData.get('file') as File;
    if (!file) {
      return NextResponse.json(
        { status: 'error', message: 'No file provided' },
        { status: 400 }
      );
    }

    // 1. Clean Data via ML Service first
    const cleanFormData = new FormData();
    cleanFormData.append('file', file);
    
    const cleanUrl = new URL(`${MARKETING_SERVICE_URL}/auto-clean/clean-data`);
    cleanUrl.searchParams.set('user_id', userId);

    const cleanResponse = await fetch(cleanUrl.toString(), {
      method: 'POST',
      body: cleanFormData,
    });

    if (!cleanResponse.ok) {
      const errText = await cleanResponse.text();
      console.error('[ChatUpload] Cleaning failed:', errText);
      // Fallback: if cleaning fails, we'll try to upload the original file
      // but log it. Or we can return error. Let's return error for consistency.
      return NextResponse.json({ status: 'error', message: `Cleaning failed: ${errText}` }, { status: 500 });
    }

    const cleanedData = await cleanResponse.json();
    const rows = cleanedData.data || cleanedData;
    const csvBlob = jsonToCSV(rows);

    // 2. Upload the CLEANED CSV to the chatbot
    const externalFormData = new FormData();
    externalFormData.append('file', new File([csvBlob], 'cleaned_data.csv', { type: 'text/csv' }));

    const response = await fetch(`${MARKETING_SERVICE_URL}/chatbot/upload_file`, {
      method: 'POST',
      body: externalFormData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { status: 'error', message: `Marketing service error: ${errorText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({
      status: 'success',
      ...data,
      session_id: data.session_id || data.sessionId, // Normalize session ID field
      cleaned: true
    });
  } catch (error) {
    console.error('Chat upload proxy error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Connection to marketing service failed' },
      { status: 500 }
    );
  }
}
