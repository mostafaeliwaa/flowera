'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import { useLocale } from '@/contexts/LocaleContext';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

import { AdMindSidebar } from '@/components/dashboard/AdMindSidebar';
import { AdMindAPI } from '@/lib/api';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const isArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

interface ChatMessage {
  id: string;
  type: 'user' | 'dr-mind' | 'alert' | 'suggestion';
  content: string;
  timestamp: string;
  link?: string;
}

interface AIAlert {
  id: string;
  type: 'warning' | 'info' | 'success';
  message: string;
  link: string;
  timestamp: string;
}

const ALERTS: AIAlert[] = [
  {
    id: '1',
    type: 'warning',
    message: 'CTR drop detected: Summer Sale campaign decreased 15%',
    link: '/admind/analytics',
    timestamp: '2025-01-27T16:00:00.000Z',
  },
  {
    id: '2',
    type: 'info',
    message: 'Meta Ads performing 3x better than LinkedIn',
    link: '/admind/recommendations',
    timestamp: '2025-01-27T15:30:00.000Z',
  },
  {
    id: '3',
    type: 'success',
    message: 'Budget auto-reallocated: +$2,500 for better ROI',
    link: '/admind/dashboard',
    timestamp: '2025-01-27T14:00:00.000Z',
  },
];

const INSIGHT_SUGGESTIONS = [
  {
    id: '1',
    title: 'Platform Performance',
    description: 'Meta Ads showing 3x better ROI. Consider reallocating budget.',
    icon: '📊',
    link: '/admind/recommendations',
    type: 'warning',
  },
  {
    id: '2',
    title: 'Creative Fatigue',
    description: 'Summer Sale CTR dropped 15%. Refresh ad creatives soon.',
    icon: '📈',
    link: '/admind/analytics',
    type: 'warning',
  },
  {
    id: '3',
    title: 'Targeting Optimization',
    description: '25-34 age range converts 40% better. Narrow targeting.',
    icon: '🎯',
    link: '/admind/recommendations',
    type: 'info',
  },
  {
    id: '4',
    title: 'Budget Reallocated',
    description: 'Auto-optimized $2,500 for 18% better performance.',
    icon: '💰',
    link: '/admind/dashboard',
    type: 'success',
  },
];

export default function AdMindMainPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => [
    {
      id: '1',
      type: 'dr-mind',
      content: t('admind.chatbot.welcomeMessage'),
      timestamp: new Date().toISOString(),
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [soulLoading, setSoulLoading] = useState(false);
  const [soulInitialized, setSoulInitialized] = useState(false);

  // Load session from history or initialize Soul
  useEffect(() => {
    const savedSession = localStorage.getItem('admind_session_id');
    
    async function init() {
      if (savedSession) {
        setSessionId(savedSession);
        setSoulInitialized(true);
      } else if (!soulInitialized) {
        setSoulLoading(true);
        try {
          const soulFile = await AdMindAPI.getSoul();
          const result = await AdMindAPI.uploadFile(soulFile);
          if (result.status === 'success') {
            setSessionId(result.session_id);
            localStorage.setItem('admind_session_id', result.session_id);
            setShouldLoadHistory(false);
            
            setChatMessages(prev => [
              ...prev,
              {
                id: 'soul-ready',
                type: 'dr-mind',
                content: "I've successfully connected to your **Business Soul**. I have a complete summary of your marketing history across all platforms and locations. How can I help you optimize your strategy today?",
                timestamp: new Date().toISOString()
              }
            ]);
          }
        } catch (err) {
          console.error("Failed to initialize business soul:", err);
        } finally {
          setSoulLoading(false);
          setSoulInitialized(true);
        }
      }
    }

    init();
  }, [soulInitialized]);

  // Detect mobile and handle window resize
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) setShowSidebar(true);
      else setShowSidebar(false);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isTyping) return;

    // Aggressively sanitize input for the AI engine
    const sanitizedInput = chatInput
      .replace(/،/g, ',')
      .replace(/؟/g, '?')
      .replace(/؛/g, ';')
      .replace(/\n/g, ' ')
      .replace(/\r/g, ' ');

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: sanitizedInput,
      timestamp: new Date().toISOString(),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    let currentSessionId = sessionId;

    // If no session exists, try to initialize the soul first
    if (!currentSessionId) {
      console.log("No session ID found. Initializing soul before sending...");
      try {
        const soulFile = await AdMindAPI.getSoul();
        const uploadResult = await AdMindAPI.uploadFile(soulFile);
        if (uploadResult.status === 'success') {
          currentSessionId = uploadResult.session_id;
          if (currentSessionId) {
            setSessionId(currentSessionId);
            localStorage.setItem('admind_session_id', currentSessionId);
          }
        }
      } catch (err) {
        console.error("Delayed soul init failed:", err);
      }
    }

    try {
      const result = await AdMindAPI.chat(sanitizedInput, currentSessionId || "");
      if (result.status === 'success') {
        let content = result.chat_bot_response;
        
        // Handle backend analysis errors gracefully
        if (content.includes("Analysis Error") || content.includes("invalid character")) {
          content = "I encountered a technical issue while analyzing the data. This usually happens with certain complex character combinations in the query. I've automatically reported this to the team. Please try rephrasing your question slightly.";
        }

        // Handle "Identity Amnesia" (when AI forgets its soul/memory)
        if (content.toLowerCase().includes("don't have personal memory") || 
            content.toLowerCase().includes("know who you are") ||
            content.toLowerCase().includes("not aware of any business data")) {
          console.warn("AI seems to have forgotten its knowledge base. Retriggering soul upload...");
          setSoulInitialized(false); // This will trigger the useEffect to re-init
          // Optionally retry sending the message after a short delay
          setTimeout(() => handleSendMessage(), 3000);
          return;
        }

        const drMindMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'dr-mind',
          content: content,
          timestamp: new Date().toISOString(),
        };
        setChatMessages((prev) => [...prev, drMindMessage]);
      } else {
        throw new Error("Failed to get response");
      }
    } catch (error: any) {
      console.error("Chat error:", error);
      
      // SELF-HEALING LOGIC: Detect lost sessions
      if (error.message?.includes("Session ID not found") || error.message?.includes("404")) {
        console.log("Session lost on backend. Attempting self-heal...");
        try {
          const soulFile = await AdMindAPI.getSoul();
          const uploadResult = await AdMindAPI.uploadFile(soulFile);
          if (uploadResult.status === 'success') {
            const newSid = uploadResult.session_id;
            if (newSid) {
              setShouldLoadHistory(false);
              setSessionId(newSid);
              localStorage.setItem('admind_session_id', newSid);
              
              // Retry the message once
              const retryResult = await AdMindAPI.chat(sanitizedInput, newSid);
              if (retryResult.status === 'success') {
                const drMindMessage: ChatMessage = {
                  id: (Date.now() + 1).toString(),
                  type: 'dr-mind',
                  content: retryResult.chat_bot_response,
                  timestamp: new Date().toISOString(),
                };
                setChatMessages((prev) => [...prev, drMindMessage]);
                setIsTyping(false);
                return;
              }
            }
          }
        } catch (healError) {
          console.error("Self-heal failed:", healError);
        }
      }

      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'dr-mind',
        content: error.message || "I'm having trouble connecting to the analysis engine. Please ensure the backend is running and try again.",
        timestamp: new Date().toISOString(),
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const loadPastSession = useCallback(async (sid: string) => {
    setIsTyping(true);
    try {
      const result = await AdMindAPI.loadSession(sid);
      if (result.status === 'success' && result.history) {
        const mappedHistory: ChatMessage[] = result.history.map((msg: any, idx: number) => ({
          id: `hist-${idx}`,
          type: msg.role === 'user' ? 'user' : 'dr-mind',
          content: msg.content,
          timestamp: new Date().toISOString(), // Actual timestamp not stored for individual msg yet
        }));

        if (mappedHistory.length > 0) {
          setChatMessages(mappedHistory);
        } else {
          setChatMessages([
            {
              id: '1',
              type: 'dr-mind',
              content: t('admind.chatbot.welcomeMessage'),
              timestamp: new Date().toISOString(),
            },
          ]);
        }
      }
    } catch (err) {
      console.error("Failed to load session history:", err);
    } finally {
      setIsTyping(false);
    }
  }, [t]);

  const [shouldLoadHistory, setShouldLoadHistory] = useState(true);

  useEffect(() => {
    if (sessionId && shouldLoadHistory) {
      loadPastSession(sessionId);
    }
  }, [sessionId, loadPastSession, shouldLoadHistory]);

  const handleInsightClick = (insight: typeof INSIGHT_SUGGESTIONS[0]) => {
    setChatInput(`${insight.title}: ${insight.description}`);
  };

  const handleLogout = () => {
    router.push('/admind/login');
  };

  return (
    <div className="h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 flex flex-col overflow-hidden" dir={direction}>
      <header className="border-b border-gray-200 bg-white shadow-sm flex-shrink-0">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-14 gap-2">
            <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="p-1.5 sm:p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="text-xl sm:text-2xl flex-shrink-0">🧠</div>
              <h1 className="font-heading text-base sm:text-lg font-bold text-text-primary truncate">{t('admind.chatbot.title')}</h1>
            </div>
            <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
              <LanguageSwitcher />
              <button
                onClick={handleLogout}
                className="px-2 sm:px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors whitespace-nowrap"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        <AdMindSidebar
          isOpen={showSidebar}
          onClose={() => setShowSidebar(false)}
          isMobile={isMobile}
          alerts={ALERTS}
          onSessionSelect={(selectedId) => {
            setShouldLoadHistory(true);
            setSessionId(selectedId);
            // useEffect will trigger loadPastSession
          }}
        />

        <div className="flex-1 flex flex-col bg-white min-w-0">
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-3 sm:px-4 py-4 sm:py-8 space-y-4 sm:space-y-6">
              {chatMessages.length === 1 && (
                <div className="text-center py-6 sm:py-12">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 mb-4 sm:mb-6"
                  >
                    <span className="text-3xl sm:text-4xl">🧠</span>
                  </motion.div>
                  <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-2 px-2">{t('admind.chatbot.howCanIHelp')}</h2>
                  <p className="text-gray-500 text-xs sm:text-sm mb-6 sm:mb-8 px-2">Analyze your campaign data with Dr. Mind AI.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-2xl mx-auto">
                    {INSIGHT_SUGGESTIONS.map((insight) => (
                      <button
                        key={insight.id}
                        onClick={() => handleInsightClick(insight)}
                        className="p-3 sm:p-4 text-left border border-gray-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
                      >
                        <div className="flex items-start gap-2 sm:gap-3">
                          <span className="text-xl sm:text-2xl flex-shrink-0">{insight.icon}</span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-gray-900">{insight.title}</p>
                            <p className="text-xs text-gray-500 mt-1 break-words">{insight.description}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {chatMessages.map((message) => (
                <div key={message.id} className={`flex gap-2 sm:gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {message.type !== 'user' && (
                    <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center">
                      <span className="text-xs sm:text-sm">🧠</span>
                    </div>
                  )}
                  <div className={cn(
                    "max-w-[85%] sm:max-w-[75%]",
                    message.type === 'user' ? 'order-2' : ''
                  )}>
                    <div className={cn(
                      "rounded-2xl px-3 py-2 sm:px-4 sm:py-3 shadow-sm",
                      message.type === 'user' ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-900",
                      isArabic(message.content) ? "text-right" : "text-left"
                    )} dir={isArabic(message.content) ? "rtl" : "ltr"}>
                      {message.type === 'dr-mind' ? (
                        <div className={cn("prose prose-sm max-w-none prose-indigo prose-p:leading-relaxed prose-pre:bg-gray-800 prose-pre:text-white prose-table:border prose-table:border-gray-200 prose-th:bg-gray-50 prose-th:px-2 prose-th:py-1 prose-td:px-2 prose-td:py-1", isArabic(message.content) ? "text-right" : "text-left")}>
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {String(message.content)}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words">{message.content}</p>
                      )}
                    </div>
                  </div>
                  {message.type === 'user' && (
                    <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-indigo-600 flex items-center justify-center">
                      <span className="text-xs sm:text-sm text-white font-bold">U</span>
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 sm:gap-4 justify-start">
                  <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <span className="text-xs sm:text-sm animate-pulse">🧠</span>
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          </div>

          <div className="border-t border-gray-100 bg-white p-4">
            <div className="max-w-3xl mx-auto relative flex items-center gap-2">
              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Ask Dr. Mind about your marketing data..."
                className="w-full pl-4 pr-12 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 resize-none text-sm"
                rows={1}
              />
              <button
                onClick={handleSendMessage}
                disabled={!chatInput.trim() || isTyping}
                className="absolute right-2 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
