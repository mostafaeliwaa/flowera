'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, User, Brain, AlertCircle } from 'lucide-react';
import { AdMindAPI } from '@/lib/api';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const isArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

interface ChatMessage {
    id: string;
    type: 'user' | 'dr-mind';
    content: string;
    timestamp: string;
}

const INSIGHT_SUGGESTIONS = [
    { id: '1', title: 'Platform Performance', description: 'Meta Ads showing 3x better ROI.', icon: '📊' },
    { id: '2', title: 'Creative Fatigue', description: 'Summer Sale CTR dropped 15%.', icon: '📈' },
    { id: '3', title: 'Targeting Optimization', description: '25-34 age range converts 40% better.', icon: '🎯' },
    { id: '4', title: 'Budget Reallocated', description: 'Auto-optimized $2,500 for better performance.', icon: '💰' },
];

interface AIChatbotScreenProps {
    sessionId?: string | null;
}

const AIChatbotScreen: React.FC<AIChatbotScreenProps> = ({ sessionId: initialSessionId }) => {
    const chatEndRef = useRef<HTMLDivElement>(null);
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    const [chatInput, setChatInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [sessionId, setSessionId] = useState<string | null>(initialSessionId || null);

    useEffect(() => {
        const initializeChat = async () => {
            if (initialSessionId) {
                setSessionId(initialSessionId);
                loadPastSession(initialSessionId);
            } else {
                setChatMessages([{
                    id: 'welcome',
                    type: 'dr-mind',
                    content: "Hello! I'm Dr. Mind, your AI marketing strategist. I'm ready to analyze your performance and suggest optimizations. What's on your mind today?",
                    timestamp: new Date().toISOString()
                }]);
            }
        };

        initializeChat();
    }, [initialSessionId]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatMessages]);

    const loadPastSession = async (sid: string) => {
        setIsTyping(true);
        try {
            const result = await AdMindAPI.loadSession(sid);
            if (result.status === 'success' && result.history) {
                const mappedHistory: ChatMessage[] = result.history.map((msg: any, idx: number) => ({
                    id: `hist-${idx}`,
                    type: msg.role === 'user' ? 'user' : 'dr-mind',
                    content: msg.content,
                    timestamp: new Date().toISOString(),
                }));
                setChatMessages(mappedHistory);
            }
        } catch (err) {
            console.error("Failed to load session:", err);
        } finally {
            setIsTyping(false);
        }
    };

    const performOnboarding = async () => {
        console.log("Priming intelligence engine with business soul...");
        try {
            const soulFile = await AdMindAPI.getSoul();
            localStorage.setItem('admind_upload_mode', 'chat');
            const uploadRes = await AdMindAPI.uploadFile(soulFile);
            
            if (uploadRes.status === 'success' && uploadRes.session_id) {
                setSessionId(uploadRes.session_id);
                localStorage.setItem('admind_session_id', uploadRes.session_id);
                return uploadRes.session_id;
            }
        } catch (err) {
            console.error("Lazy onboarding failed:", err);
        }
        return null;
    };

    const handleSendMessage = async () => {
        if (!chatInput.trim() || isTyping) return;

        const sanitizedInput = chatInput.trim();
        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'user',
            content: sanitizedInput,
            timestamp: new Date().toISOString(),
        };

        setChatMessages(prev => [...prev, userMessage]);
        setChatInput('');
        setIsTyping(true);

        try {
            let currentSid = sessionId;
            
            // LAZY ONBOARDING: If no session exists, prime it now
            if (!currentSid) {
                currentSid = await performOnboarding();
            }

            let result = await AdMindAPI.chat(sanitizedInput, currentSid || "");
            
            // SELF-HEALING: If session is lost in backend memory (404), re-upload soul and retry
            if (!result.status || result.status === 'error' || (result as any).raw_status === 404) {
                const isSessionLost = (result.message || "").includes("Session ID not found") || (result as any).raw_status === 404;
                if (isSessionLost) {
                    console.warn("Dr. Mind session lost. Re-priming intelligence engine...");
                    const newSid = await performOnboarding();
                    if (newSid) {
                        result = await AdMindAPI.chat(sanitizedInput, newSid);
                    }
                }
            }

            if (result.status === 'success') {
                const content = result.chat_bot_response;
                
                // Detect technical errors inside the 'success' response
                if (content.includes('Analysis Error: 429') || content.includes('Quota exceeded')) {
                    throw new Error('429_QUOTA');
                }

                const drMindMessage: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    type: 'dr-mind',
                    content: content,
                    timestamp: new Date().toISOString(),
                };
                setChatMessages(prev => [...prev, drMindMessage]);
                if (result.session_id && !sessionId) {
                    setSessionId(result.session_id);
                    localStorage.setItem('admind_session_id', result.session_id);
                }
            } else {
                throw new Error(result.message || "Failed to get a response from Dr. Mind.");
            }
        } catch (error: any) {
            console.error("Chat error:", error);
            const drMindMessage: ChatMessage = {
                id: (Date.now() + 1).toString(),
                type: 'dr-mind',
                content: (error.message === '429_QUOTA' || error.message.includes('429') || error.message.toLowerCase().includes('quota'))
                    ? "I've been thinking very hard today and I need just a moment to catch my breath! My intelligence quota has been reached for the hour. Could you please wait about 60 seconds and try again? I'll be ready to dive back into your data then!"
                    : error.message.includes('504') 
                        ? "I'm currently thinking very deeply about your request, but it's taking a bit longer than expected. This usually happens with very complex data. Could you try asking in a slightly simpler way, or give me a moment to catch my breath?"
                        : "I hit a small snag while processing your request. Don't worry, I'm already looking into it! Could you try sending that again for me?",
                timestamp: new Date().toISOString(),
            };
            setChatMessages(prev => [...prev, drMindMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] animate-in fade-in duration-500">
            <div className="px-4 py-6 border-b border-gray-100 bg-white/30 backdrop-blur-md">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-black text-gray-900 font-heading">Dr. Mind Intelligence</h1>
                    <p className="text-gray-500 font-medium">Chat with your AI marketing brain to optimize performance.</p>
                </div>
            </div>
            
            <div className="flex-1 overflow-y-auto px-4 py-8 custom-scrollbar">
                <div className="max-w-4xl mx-auto space-y-6">
                    {chatMessages.length <= 1 && (
                        <div className="text-center py-12">
                            <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-indigo-100">
                                <Brain size={40} />
                            </div>
                            <h2 className="text-3xl font-black text-gray-900 font-heading mb-3">Ask Dr. Mind Intelligence</h2>
                            <p className="text-gray-500 font-medium mb-12">I can analyze your data, predict outcomes, and suggest optimizations.</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                                {INSIGHT_SUGGESTIONS.map((insight) => (
                                    <button
                                        key={insight.id}
                                        onClick={() => setChatInput(insight.title)}
                                        className="p-5 text-left bg-white border border-gray-100 rounded-[2rem] hover:border-indigo-200 hover:bg-indigo-50/30 transition-all shadow-sm group"
                                    >
                                        <div className="flex items-start gap-4">
                                            <span className="text-3xl group-hover:scale-110 transition-transform">{insight.icon}</span>
                                            <div>
                                                <p className="font-bold text-gray-900">{insight.title}</p>
                                                <p className="text-sm text-gray-400 font-medium mt-1">{insight.description}</p>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {chatMessages.map((message) => (
                        <div key={message.id} className={`flex gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {message.type === 'dr-mind' && (
                                <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-indigo-100">
                                    <Brain size={20} />
                                </div>
                            )}
                            <div className={cn(
                                "max-w-[85%] rounded-[2rem] px-6 py-4 shadow-sm border",
                                message.type === 'user' 
                                    ? "bg-gray-900 text-white border-gray-800" 
                                    : "bg-white text-gray-900 border-gray-100",
                                isArabic(message.content) ? "text-right" : "text-left"
                            )} dir={isArabic(message.content) ? "rtl" : "ltr"}>
                                {message.type === 'dr-mind' ? (
                                    <div className="prose prose-indigo max-w-none prose-p:leading-relaxed">
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                            {message.content}
                                        </ReactMarkdown>
                                    </div>
                                ) : (
                                    <p className="font-medium">{message.content}</p>
                                )}
                            </div>
                            {message.type === 'user' && (
                                <div className="w-10 h-10 rounded-2xl bg-gray-200 flex items-center justify-center text-gray-600 flex-shrink-0">
                                    <User size={20} />
                                </div>
                            )}
                        </div>
                    ))}
                    
                    {isTyping && (
                        <div className="flex gap-4 justify-start">
                            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white flex-shrink-0">
                                <Brain size={20} className="animate-pulse" />
                            </div>
                            <div className="bg-white border border-gray-100 rounded-[2rem] px-6 py-4 shadow-sm flex items-center gap-3">
                                <div className="flex gap-1.5">
                                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" />
                                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest animate-pulse">
                                    {sessionId ? "Dr. Mind is Thinking..." : "Priming Intelligence..."}
                                </span>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>
            </div>

            <div className="p-6 bg-transparent">
                <div className="max-w-4xl mx-auto relative group">
                    <textarea
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSendMessage();
                            }
                        }}
                        placeholder="Ask Dr. Mind about your marketing performance..."
                        className="w-full pl-6 pr-16 py-5 bg-white border border-gray-100 rounded-[2.5rem] shadow-xl shadow-gray-200/50 focus:ring-2 focus:ring-indigo-600 focus:border-transparent resize-none text-gray-900 font-medium outline-none transition-all"
                        rows={1}
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={!chatInput.trim() || isTyping}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIChatbotScreen;
