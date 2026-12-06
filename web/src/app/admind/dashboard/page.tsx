'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, Bell, Search, User } from 'lucide-react';
import { AdMindSidebar } from '@/components/dashboard/AdMindSidebar';
import PostCampaignScreen from '@/components/dashboard/PostCampaignScreen';
import OngoingCampaignScreen from '@/components/dashboard/OngoingCampaignScreen';
import PreCampaignScreen from '@/components/dashboard/PreCampaignScreen';
import AIChatbotScreen from '@/components/dashboard/AIChatbotScreen';
import AnalyticsScreen from '@/components/dashboard/AnalyticsScreen';
import ReportsScreen from '@/components/dashboard/ReportsScreen';
import { useLocale } from '@/contexts/LocaleContext';
import { cn } from '@/lib/utils';

export default function AdMindDashboardPage() {
  const router = useRouter();
  const { direction } = useLocale();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState('post');
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('admind_token');
    if (!token) {
      router.push('/admind/login');
      setIsAuthenticated(false);
    } else {
      setIsAuthenticated(true);
    }

    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [router]);

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'post': return <PostCampaignScreen />;
      case 'ongoing': return <OngoingCampaignScreen />;
      case 'pre': return <PreCampaignScreen />;
      case 'chat': return <AIChatbotScreen sessionId={currentSessionId} />;
      case 'analytics': return <AnalyticsScreen />;
      case 'reports': return <ReportsScreen />;
      default: return <PostCampaignScreen />;
    }
  };

  const handleSessionSelect = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    setActiveTab('chat');
  };

  if (isAuthenticated === null || isAuthenticated === false) {
    return <div className="h-screen w-full bg-white flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
    </div>;
  }

  return (
    <div className="flex h-screen bg-[#fcfdfe] overflow-hidden" dir={direction}>
      <AdMindSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isMobile={isMobile}
        activeTab={activeTab}
        onTabChange={(tabId) => {
          if (tabId !== activeTab) {
            setCurrentSessionId(null);
          }
          setActiveTab(tabId);
        }}
        onSessionSelect={handleSessionSelect}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Main Header */}
        <header className="h-20 border-b border-gray-100 bg-white/50 backdrop-blur-xl flex items-center justify-between px-8 flex-shrink-0 z-10">
          <div className="flex items-center gap-4">
            {isMobile && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
            )}
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search campaigns, reports..." 
                className="pl-11 pr-4 py-2.5 bg-gray-50 border-none rounded-2xl w-80 text-sm focus:ring-2 focus:ring-indigo-600/10 transition-all outline-none font-medium"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2.5 hover:bg-gray-100 rounded-2xl text-gray-400 hover:text-gray-600 transition-all relative">
              <Bell className="w-5.5 h-5.5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-10 w-[1px] bg-gray-100 mx-2" />
            <button className="flex items-center gap-3 p-1.5 pr-4 hover:bg-gray-50 rounded-2xl transition-all group">
              <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <User size={18} />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-black text-gray-900 leading-tight">Saif Nasser</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Premium Plan</p>
              </div>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            {renderActiveScreen()}
          </div>
        </main>
      </div>
    </div>
  );
}
