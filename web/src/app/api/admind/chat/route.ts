import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/serverAuth';

const MARKETING_SERVICE_URL = process.env.MARKETING_SERVICE_URL || 'https://marketing-service.onrender.com';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s timeout for ML processing

    const rawQuery = body.query || body.chat_text || "";
    // Aggressively sanitize for the AI engine's Python/JSON parser
    const sanitizedQuery = rawQuery
      .replace(/،/g, ',')
      .replace(/؟/g, '?')
      .replace(/؛/g, ';');

    // KNOWLEDGE INJECTION: Fetch MEMORY and USER files to prime the AI
    let contextHeader = "";
    try {
      const user = getAuthUser(req);
      if (user) {
        const knowledge = await query(`
          SELECT file_name, content FROM public.user_knowledge WHERE client_id = $1
        `, [user.client_id]);

        const memory = knowledge.rows.find(k => k.file_name === 'MEMORY.md')?.content || "";
        const userInfo = knowledge.rows.find(k => k.file_name === 'USER.md')?.content || "";

        if (memory || userInfo) {
          contextHeader = `[PERSONAL ARCHIVE & IDENTITY]
- MEMORY (MEMORY.md): ${memory}
- USER PREFERENCES (USER.md): ${userInfo}

[AUTONOMOUS LEARNING DIRECTIVE]
- If you discover a NEW permanent fact about the user's business or industry, output it at the end of your response as: [LEARN_MEMORY: the new fact].
- If the user expresses a NEW preference or personal detail, output it as: [LEARN_USER: the new preference].
- Use these tags ONLY for significant, permanent information you want to remember in future sessions.

[INSTRUCTION]
Answer the user's query using the context above while maintaining your sophisticated, helpful Dr. Mind persona.\n\n`;
        }
      }
    } catch (err) {
      console.error("Knowledge injection failed:", err);
    }

    const fullQuery = contextHeader + sanitizedQuery;

    try {
      const targetSessionId = body.session_id || crypto.randomUUID();
      const chatUrl = new URL(`${MARKETING_SERVICE_URL}/chatbot/chat`);
      chatUrl.searchParams.set('session_id', targetSessionId);

      console.log(`[ChatProxy] Sending request to ${chatUrl.toString()} with session_id: ${targetSessionId}`);

      const response = await fetch(chatUrl.toString(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: fullQuery,
          session_id: targetSessionId,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Marketing service error response:', errorText);

        // Return the real error from the backend so the user knows exactly what's happening
        return NextResponse.json(
          {
            status: 'error',
            message: `Marketing Service Error: ${errorText}`,
            detail: errorText,
            raw_status: response.status
          },
          { status: response.status }
        );
      }

      const data = await response.json();
      console.log('Marketing service success response:', data);

      let finalContent = data.result || data.chat_bot_response || data.response || "No response content.";

      // AUTONOMOUS LEARNING: Intercept [LEARN_...] tags
      const user = getAuthUser(req);
      if (user) {
        const memoryMatch = finalContent.match(/\[LEARN_MEMORY: (.*?)\]/);
        const userMatch = finalContent.match(/\[LEARN_USER: (.*?)\]/);

        if (memoryMatch) {
          const newFact = memoryMatch[1];
          await query(`
            UPDATE public.user_knowledge 
            SET content = content || E'\n- ' || $2, updated_at = CURRENT_TIMESTAMP
            WHERE client_id = $1 AND file_name = 'MEMORY.md'
          `, [user.client_id, newFact]);
          finalContent = finalContent.replace(memoryMatch[0], '').trim();
        }

        if (userMatch) {
          const newPref = userMatch[1];
          await query(`
            UPDATE public.user_knowledge 
            SET content = content || E'\n- ' || $2, updated_at = CURRENT_TIMESTAMP
            WHERE client_id = $1 AND file_name = 'USER.md'
          `, [user.client_id, newPref]);
          finalContent = finalContent.replace(userMatch[0], '').trim();
        }
      }

      // PERSISTENCE: Save to local DB
      try {
        if (user && body.session_id) {
          // 1. Upsert session
          await query(`
            INSERT INTO public.chat_sessions (session_id, client_id, title, updated_at)
            VALUES ($1, $2, $3, CURRENT_TIMESTAMP)
            ON CONFLICT (session_id) DO UPDATE SET updated_at = CURRENT_TIMESTAMP
          `, [body.session_id, user.client_id, sanitizedQuery.substring(0, 50) + (sanitizedQuery.length > 50 ? '...' : '')]);

          // 2. Save user message
          await query(`
            INSERT INTO public.chat_messages (session_id, role, content)
            VALUES ($1, 'user', $2)
          `, [body.session_id, sanitizedQuery]);

          // 3. Save AI message (the cleaned content)
          await query(`
            INSERT INTO public.chat_messages (session_id, role, content)
            VALUES ($1, 'dr-mind', $2)
          `, [body.session_id, finalContent]);
        }
      } catch (dbErr) {
        console.error('Failed to persist chat to DB:', dbErr);
      }

      return NextResponse.json({
        status: 'success',
        chat_bot_response: finalContent,
        session_id: data.session_id || body.session_id,
      });
    } catch (err: any) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        return NextResponse.json(
          { status: 'error', message: 'Chatbot request timed out. The AI engine is taking too long to respond.' },
          { status: 504 }
        );
      }
      throw err;
    }
  } catch (error) {
    console.error('Chat proxy error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Connection to marketing service failed' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
      return NextResponse.json({ error: 'session_id query param is required' }, { status: 400 });
    }

    const url = new URL(`${MARKETING_SERVICE_URL}/chatbot/clear_session`);
    url.searchParams.set('session_id', sessionId);

    const response = await fetch(url.toString(), { method: 'DELETE' });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { status: 'error', message: `Failed to clear session: ${errorText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({ status: 'success', ...data });
  } catch (error) {
    console.error('Clear session error:', error);
    return NextResponse.json({ status: 'error', message: 'Failed to clear session' }, { status: 500 });
  }
}
