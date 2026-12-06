'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import { useLocale } from '@/contexts/LocaleContext';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant' | 'alert' | 'suggestion';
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

const MOCK_ALERTS: AIAlert[] = [
  {
    id: '1',
    type: 'warning',
    message: 'Low stock alert: Laptops (8 remaining)',
    link: '/supplymind/inventory',
    timestamp: '2025-01-27T16:00:00.000Z',
  },
  {
    id: '2',
    type: 'info',
    message: 'New order received from Ahmed Ali',
    link: '/supplymind/orders',
    timestamp: '2025-01-27T15:30:00.000Z',
  },
  {
    id: '3',
    type: 'warning',
    message: 'Profit margin dropped 5% this week',
    link: '/supplymind/reports',
    timestamp: '2025-01-27T14:00:00.000Z',
  },
];

const INSIGHT_SUGGESTIONS = [
  {
    id: '1',
    title: 'Low Stock Alert',
    description: 'You have 12 items with low stock. Consider reordering soon.',
    icon: '📦',
    link: '/supplymind/inventory',
    type: 'warning',
  },
  {
    id: '2',
    title: 'Profit Trend',
    description: 'Profit margin dropped 5% this week. View detailed reports.',
    icon: '📊',
    link: '/supplymind/reports',
    type: 'warning',
  },
  {
    id: '3',
    title: 'Order Activity',
    description: '8 new orders pending assignment. Review orders module.',
    icon: '📱',
    link: '/supplymind/orders',
    type: 'info',
  },
  {
    id: '4',
    title: 'Top Items',
    description: 'Office Chairs and Laptops are your best sellers this month.',
    icon: '💰',
    link: '/supplymind/reports',
    type: 'success',
  },
];

export default function ChatbotPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [selectedDataSource, setSelectedDataSource] = useState<'inventory' | 'orders' | 'reports'>('inventory');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => [
    {
      id: '1',
      type: 'assistant',
      content: t('chatbot.welcomeMessage'),
      timestamp: new Date().toISOString(),
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (!chatInput.trim() || isTyping) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: chatInput,
      timestamp: new Date().toISOString(),
    };

    setChatMessages([...chatMessages, userMessage]);
    setChatInput('');
    setIsTyping(true);

    // Simulate AI response with typing delay
    setTimeout(() => {
      const responses: Record<string, string[]> = {
        inventory: [
          'You currently have 125 items in inventory with a total value of $125,430.',
          'There are 12 items with low stock that need reordering. Would you like me to generate purchase orders?',
          'Your inventory is well-stocked in most categories, but Electronics needs attention.',
          'Top items by value: Laptops ($10,399.92), Office Chairs ($8,999.55), and Monitors ($3,999.75).',
        ],
        orders: [
          'You have 8 pending orders and 3 processing orders. Total value: $42,150.30.',
          'The latest order is from Ahmed Ali for $5,499.85. It\'s waiting for branch assignment.',
          'Your average order value this week is $3,250.50, up 15% from last week.',
          'Most orders are coming from WhatsApp (65%), followed by email (25%) and phone (10%).',
        ],
        reports: [
          'Your monthly profit is $45,230, up 12% from last month. Great work!',
          'Top selling items this week: Office Chairs (120 units), Laptops (45 units), and Monitors (30 units).',
          'Stock value increased by 8% this month. Your inventory turnover is healthy.',
          'Revenue this month: $125,430 with a profit margin of 36%.',
        ],
      };

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: responses[selectedDataSource][Math.floor(Math.random() * responses[selectedDataSource].length)],
        timestamp: new Date().toISOString(),
      };

      setChatMessages((prev) => [...prev, userMessage, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleInsightClick = (insight: typeof INSIGHT_SUGGESTIONS[0]) => {
    const suggestionMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'suggestion',
      content: `${insight.title}: ${insight.description}`,
      timestamp: new Date().toISOString(),
      link: insight.link,
    };
    setChatMessages([...chatMessages, suggestionMessage]);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col" dir={direction}>
      {/* Minimal Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/supplymind/dashboard')}
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
              >
                {direction === 'rtl' ? 'رجوع ←' : '← ' + t('common.back')}
              </button>
              <h1 className="font-medium text-gray-900">{t('chatbot.title')}</h1>
            </div>
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                title="Toggle sidebar"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Collapsible */}
        <AnimatePresence>
          {showSidebar && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-r border-gray-200 bg-white flex flex-col overflow-hidden"
            >
              {/* Data Source Selector */}
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                  {t('chatbot.dataSource')}
                </h3>
                <div className="space-y-1">
                  {(['inventory', 'orders', 'reports'] as const).map((source) => (
                    <button
                      key={source}
                      onClick={() => setSelectedDataSource(source)}
                      className={`w-full px-3 py-2 rounded-md text-left text-sm transition-colors ${
                        selectedDataSource === source
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {source === 'inventory' && '📦 '}
                      {source === 'orders' && '📱 '}
                      {source === 'reports' && '📊 '}
                      {t(`chatbot.${source}`)}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Alerts */}
              <div className="flex-1 overflow-y-auto p-4">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                  {t('chatbot.alerts')}
                </h3>
                <div className="space-y-2">
                  {MOCK_ALERTS.map((alert) => (
                    <button
                      key={alert.id}
                      onClick={() => router.push(alert.link)}
                      className="w-full text-left p-3 rounded-lg text-sm hover:bg-gray-100 transition-colors border border-gray-200"
                    >
                      <div className="flex items-start gap-2">
                        <span className={`text-xs ${
                          alert.type === 'warning' ? 'text-yellow-600' :
                          alert.type === 'info' ? 'text-blue-600' :
                          'text-green-600'
                        }`}>
                          {alert.type === 'warning' ? '⚠️' : alert.type === 'info' ? 'ℹ️' : '✓'}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-gray-900">{alert.message}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(alert.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
              {chatMessages.length === 1 && (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                    <span className="text-2xl">🧠</span>
                  </div>
                  <h2 className="text-xl font-medium text-gray-900 mb-2">{t('chatbot.howCanIHelp')}</h2>
                  <p className="text-gray-500 text-sm mb-8">
                    {t('chatbot.askAbout', { source: t(`chatbot.${selectedDataSource}`) })}
                  </p>
                  
                  {/* Quick Suggestions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {INSIGHT_SUGGESTIONS.slice(0, 4).map((insight) => (
                      <button
                        key={insight.id}
                        onClick={() => handleInsightClick(insight)}
                        className="p-4 text-left border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-xl">{insight.icon}</span>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{insight.title}</p>
                            <p className="text-xs text-gray-500 mt-1">{insight.description}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Messages */}
              {chatMessages.map((message, index) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${
                    message.type === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.type !== 'user' && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <span className="text-sm">🧠</span>
                    </div>
                  )}
                  <div className={`max-w-[85%] ${message.type === 'user' ? 'order-2' : ''}`}>
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        message.type === 'user'
                          ? 'bg-gray-900 text-white rounded-br-md'
                          : message.type === 'suggestion'
                          ? 'bg-blue-50 text-blue-900 border border-blue-200 rounded-bl-md'
                          : 'bg-gray-100 text-gray-900 rounded-bl-md'
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                      {message.link && (
                        <button
                          onClick={() => router.push(message.link!)}
                          className="mt-2 text-xs underline font-medium"
                        >
                          View Details →
                        </button>
                      )}
                    </div>
                  </div>
                  {message.type === 'user' && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center">
                      <span className="text-sm text-white">U</span>
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-4 justify-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <span className="text-sm">🧠</span>
                  </div>
                  <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>
          </div>

          {/* Chat Input */}
          <div className="border-t border-gray-200 bg-white">
            <div className="max-w-3xl mx-auto px-4 py-4">
              <div className="flex items-end gap-3">
                <div className="flex-1 relative">
                  <textarea
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder={t('chatbot.messagePlaceholder', { source: t(`chatbot.${selectedDataSource}`) })}
                    rows={1}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none max-h-32 overflow-y-auto text-sm"
                    style={{
                      height: 'auto',
                    }}
                    onInput={(e) => {
                      const target = e.target as HTMLTextAreaElement;
                      target.style.height = 'auto';
                      target.style.height = target.scrollHeight + 'px';
                    }}
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim() || isTyping}
                  className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                {t('chatbot.canMakeMistakes')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
