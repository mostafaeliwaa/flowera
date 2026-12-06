/**
 * AdMind API Client
 * This file handles all backend communications with the local Next.js API routes.
 * The Next.js API routes act as a secure proxy to the external ML services and the PostgreSQL database.
 */

const API_BASE = '/api/admind';

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
    try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('admind_token') : null;
        
        const defaultHeaders: Record<string, string> = {};
        if (token) {
            defaultHeaders['Authorization'] = `Bearer ${token}`;
        }

        if (!(options.body instanceof FormData)) {
            defaultHeaders['Content-Type'] = 'application/json';
        }

        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: {
                ...defaultHeaders,
                ...(options.headers as any),
            },
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'API request failed' }));
            const error = new Error(errorData.message || `HTTP error! status: ${response.status}`);
            (error as any).status = response.status;
            throw error;
        }

        return await response.json();
    } catch (error) {
        console.error(`[API] Request to ${endpoint} failed:`, error);
        throw error;
    }
}

// Simple state to store the generated plan during the session (client-side only for now)
let currentGeneratedPlan: { plan: string; name: string } | null = null;
const appendedMessages: Record<string, { role: string; content: string }[]> = {};

export const AdMindAPI = {
    /**
     * Authentication
     */
    login: async (email: string, password?: string) => {
        return await fetchAPI('/auth', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    },

    signup: async (name: string, email: string, password?: string) => {
        return await fetchAPI('/signup', {
            method: 'POST',
            body: JSON.stringify({ name, email, password }),
        });
    },

    getMe: async () => {
        return await fetchAPI('/auth', {
            method: 'GET',
        });
    },

    /**
     * Dashboard & History
     */
    getDashboard: async () => {
        const result = await fetchAPI('/dashboard');
        // Map backend response to component expectations
        const { data } = result;
        return {
            status: 'success',
            metrics: {
                total_revenue: { value: data.total_revenue, formatted: `$${data.total_revenue.toLocaleString()}` },
                total_spent: { value: data.total_spend, formatted: `$${data.total_spend.toLocaleString()}` },
                total_conversions: { value: data.total_conversions, formatted: data.total_conversions.toLocaleString() },
                total_clicks: { value: data.total_clicks, formatted: data.total_clicks.toLocaleString() },
                total_profit: { 
                    value: data.total_revenue - data.total_spend, 
                    formatted: `$${(data.total_revenue - data.total_spend).toLocaleString()}` 
                },
                avg_roi: { 
                    value: data.total_revenue / (data.total_spend || 1), 
                    formatted: `${(data.total_revenue / (data.total_spend || 1)).toFixed(2)}x` 
                },
                avg_cpa: {
                    value: data.total_spend / (data.total_conversions || 1),
                    formatted: `$${(data.total_spend / (data.total_conversions || 1)).toFixed(2)}`
                }
            },
            charts: {
                platform_comparison: {
                    title: "📊 Platform Performance Comparison",
                    x: data.platforms.map((p: any) => p.platform_name),
                    datasets: [
                        { name: "Revenue", data: data.platforms.map((p: any) => parseFloat(p.revenue)), color: "#1e40af" },
                        { name: "Budget Spent", data: data.platforms.map((p: any) => parseFloat(p.spend)), color: "#ec4899" },
                        { name: "ROI", data: data.platforms.map((p: any) => parseFloat(p.revenue) / (parseFloat(p.spend) || 1)), color: "#00ff88" }
                    ]
                },
                monthly_trends: {
                    title: "📈 Monthly Performance Trends",
                    x: data.trends.map((t: any) => t.month),
                    datasets: [
                        { name: "Spend", data: data.trends.map((t: any) => parseFloat(t.spend)), color: "#ec4899" },
                        { name: "Revenue", data: data.trends.map((t: any) => parseFloat(t.revenue)), color: "#1e40af" }
                    ]
                },
                location_performance: {
                    title: "🌍 Performance by Location",
                    x: data.locations.map((l: any) => l.location),
                    data: data.locations.map((l: any) => parseFloat(l.roi || 0))
                }
            },
            table_data: {
                columns: ["Campaign", "Revenue", "Spend", "ROI"],
                rows: data.top_campaigns.map((c: any) => [
                    c.campaign_name, 
                    parseFloat(c.revenue), 
                    parseFloat(c.spend), 
                    parseFloat(c.roi).toFixed(2) + 'x'
                ]),
                total_rows: data.top_campaigns.length
            }
        };
    },

    getHistory: async () => {
        const result = await fetchAPI('/history');
        return {
            status: "success",
            history: (result.history || []).map((item: any) => ({
                id: item.id,
                title: item.filename || item.title,
                filename: item.filename || item.title,
                timestamp: item.timestamp,
                type: item.type,
                status: item.status
            }))
        };
    },

    /**
     * Chatbot
     */
    uploadFile: async (file: File) => {
        const isPostCampaign = localStorage.getItem('admind_upload_mode') === 'post_campaign';
        const formData = new FormData();
        formData.append('file', file);
        
        const endpoint = isPostCampaign ? "/scenario/post-campaign" : "/chat/upload";
        
        if (isPostCampaign) {
            const user = JSON.parse(localStorage.getItem('admind_user') || '{}');
            formData.append('user_id', user.client_id || '');
            formData.append('company_name', 'Default Company');
        }

        const result = await fetchAPI(endpoint, {
            method: 'POST',
            body: formData,
        });
        
        return {
            status: "success",
            ...result
        };
    },

    getSoul: async () => {
        const token = localStorage.getItem('admind_token');
        const response = await fetch('/api/admind/soul', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error("Failed to fetch soul");
        const blob = await response.blob();
        return new File([blob], "business_soul.csv", { type: "text/csv" });
    },

    chat: async (query: string, sessionId: string) => {
        try {
            const result = await fetchAPI('/chat', {
                method: 'POST',
                body: JSON.stringify({ chat_text: query, session_id: sessionId }),
            });
            
            return {
                status: "success",
                chat_bot_response: result.chat_bot_response,
                session_id: result.session_id,
                raw_status: 200
            };
        } catch (error: any) {
            return {
                status: "error",
                message: error.message,
                raw_status: error.status || 500
            };
        }
    },

    /**
     * Scenarios (Pre/Ongoing)
     */
    plan: async (data: any) => {
        const result = await fetchAPI('/scenario/pre-campaign', {
            method: 'POST',
            body: JSON.stringify(data),
        });
        
        return {
            status: "success",
            result: result.recommendation
        };
    },

    createFromPlan: async (plan: string, name: string) => {
        // Create a unique session ID
        const sessionId = `plan_${Date.now()}`;
        
        // Store the plan in the local state so it appears as the first message in chat
        if (!appendedMessages[sessionId]) {
            appendedMessages[sessionId] = [];
        }
        
        // Add the plan as the first assistant message
        appendedMessages[sessionId].push({ 
            role: 'assistant', 
            content: `### 🎯 Generated Strategy: ${name}\n\n${plan}` 
        });
        
        // Also save to history so the backend knows about it
        try {
            await fetchAPI('/chat', {
                method: 'POST',
                body: JSON.stringify({ 
                    chat_text: `[SYSTEM] User initiated chat from strategy: ${name}`, 
                    session_id: sessionId 
                }),
            });
        } catch (e) {
            console.warn("[API] Failed to persist initial session to backend, using local state only.", e);
        }

        return {
            status: "success",
            session_id: sessionId
        };
    },

    getRecommendations: async (sessionId: string, file?: File) => {
        const formData = new FormData();
        if (file) {
            formData.append('file', file);
        }
        formData.append('campaign_id', sessionId);

        const result = await fetchAPI('/scenario/ongoing-campaign', {
            method: 'POST',
            body: formData,
        });
        
        return {
            status: "success",
            failed_summary: result.recommendations ? JSON.stringify(result.recommendations) : "No optimization suggestions.",
            retrospective_summary: result.recommendations ? JSON.stringify(result.recommendations) : "No retrospective data.",
            ...result
        };
    },

    /**
     * Session Management
     */
    loadSession: async (sessionId: string) => {
        const result = await fetchAPI(`/chat/session?session_id=${sessionId}`, {
            method: 'GET'
        });
        
        // If we have local appended messages for this session, merge them
        if (appendedMessages[sessionId]) {
            const combinedMessages = [...(result.messages || [])];
            
            // Add messages that don't exist yet
            appendedMessages[sessionId].forEach(msg => {
                if (!combinedMessages.some(m => m.content === msg.content)) {
                    combinedMessages.unshift({
                        id: `local_${Date.now()}`,
                        role: msg.role === 'assistant' ? 'dr-mind' : 'user',
                        content: msg.content,
                        created_at: new Date().toISOString()
                    });
                }
            });
            
            return { ...result, messages: combinedMessages };
        }
        
        return result;
    },

    appendMessage: async (sessionId: string, content: string, role: string = 'assistant') => {
        if (!appendedMessages[sessionId]) {
            appendedMessages[sessionId] = [];
        }
        appendedMessages[sessionId].push({ role, content });
        return { status: "success" };
    },


    getChatHistory: async () => {
        return await fetchAPI('/chat/history', {
            method: 'GET'
        });
    },

    getAnalysisHistory: async () => {
        return await fetchAPI('/analysis/history', {
            method: 'GET'
        });
    },

    getAnalysisDetail: async (campaignId: string) => {
        return await fetchAPI(`/analysis/detail?id=${campaignId}`, {
            method: 'GET'
        });
    },

    getDashboardData: async () => {
        return await fetchAPI('/dashboard', {
            method: 'GET'
        });
    },

    getKnowledge: async () => {
        return await fetchAPI('/knowledge', {
            method: 'GET'
        });
    },

    updateKnowledge: async (fileName: string, content: string) => {
        return await fetchAPI('/knowledge', {
            method: 'POST',
            body: JSON.stringify({ file_name: fileName, content })
        });
    },

    deleteSession: async (sessionId: string) => {
        return { status: "success" };
    },

    renameSession: async (sessionId: string, name: string) => {
        return { status: "success", name };
    },
};
