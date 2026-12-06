'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    MessageSquare,
    CheckCircle,
    Activity,
    Sparkles,
    FileText,
    LogOut,
    X,
    Plus,
    BookOpen,
    History
} from 'lucide-react';
import { AdMindAPI } from '@/lib/api';
import { cn } from '@/lib/utils';
import { useLocale } from '@/contexts/LocaleContext';
import { useTranslation } from '@/hooks/useTranslation';

interface AIAlert {
    id: string;
    type: 'warning' | 'info' | 'success';
    message: string;
    link: string;
    timestamp: string;
}

interface AdMindSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    isMobile: boolean;
    activeTab?: string;
    onTabChange?: (tabId: string) => void;
    alerts?: AIAlert[];
    filterOptions?: Record<string, string[]>;
    onSessionSelect?: (sessionId: string) => void;
    children?: React.ReactNode;
}

export function AdMindSidebar({
    isOpen,
    onClose,
    isMobile,
    activeTab,
    onTabChange,
    onSessionSelect,
    children
}: AdMindSidebarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const { direction } = useLocale();
    const { t } = useTranslation();
    const [historyItems, setHistoryItems] = useState<any[]>([]);

    React.useEffect(() => {
        const fetchHistory = async () => {
            try {
                const result = await AdMindAPI.getChatHistory();
                if (result.status === 'success') {
                    setHistoryItems(result.history);
                }
            } catch (err) {
                console.error("Sidebar history fetch failed:", err);
            }
        };
        fetchHistory();
    }, []);

    const campaignTabs = [
        { id: 'post', icon: CheckCircle, label: 'Post-Campaign' },
        { id: 'ongoing', icon: Activity, label: 'Ongoing-Campaign' },
        { id: 'pre', icon: Sparkles, label: 'Pre-Campaign' },
        { id: 'chat', icon: MessageSquare, label: 'AI Chatbot' },
    ];

    const navLinks = [
        { id: 'analytics', icon: History, label: 'Analysis History' },
        { id: 'reports', icon: FileText, label: 'Reports' },
        { id: 'knowledge', icon: BookOpen, label: 'Knowledge Base', href: '/admind/knowledge' },
    ];

    const handleTabClick = (tabId: string) => {
        if (pathname !== '/admind/dashboard') {
            router.push('/admind/dashboard');
            // Small delay to allow navigation before triggering tab change
            setTimeout(() => onTabChange?.(tabId), 100);
        } else {
            if (tabId === 'chat') {
                localStorage.removeItem('admind_session_id');
            }
            onTabChange?.(tabId);
        }
        if (isMobile) onClose();
    };

    const handleNavClick = (link: any) => {
        if (link.href) {
            router.push(link.href);
        } else {
            handleTabClick(link.id);
        }
        if (isMobile) onClose();
    };

    const sidebarContent = (
        <div className="flex flex-col h-full bg-white border-e border-gray-200 shadow-xl lg:shadow-none">
            {/* Sidebar Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="text-2xl">🧠</div>
                    <span className="font-heading font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                        AD Mind
                    </span>
                </div>
                {isMobile && (
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
                {/* New Chat/Analysis Button */}
                <div className="mb-4">
                    <button
                        onClick={() => {
                            localStorage.removeItem('admind_session_id');
                            handleTabClick('post');
                        }}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 hover:bg-indigo-600 text-white rounded-xl text-sm font-bold transition-all shadow-sm group"
                    >
                        <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
                        New Analysis
                    </button>
                </div>

                {/* Campaign Tabs Section */}
                <div className="space-y-1">
                    <h3 className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                        Campaign Intelligence
                    </h3>
                    {campaignTabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(tab.id)}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group",
                                pathname === '/admind/dashboard' && activeTab === tab.id
                                    ? "bg-indigo-50 text-indigo-700 font-bold"
                                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                            )}
                        >
                            <tab.icon className={cn("w-4.5 h-4.5 shrink-0", (pathname === '/admind/dashboard' && activeTab === tab.id) ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-600")} />
                            <span className="truncate">{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Navigation Section */}
                <div className="space-y-1">
                    <h3 className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                        Platform Tools
                    </h3>
                    {navLinks.map((link) => (
                        <button
                            key={link.id || link.href}
                            onClick={() => handleNavClick(link)}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group",
                                (link.href ? pathname === link.href : (pathname === '/admind/dashboard' && activeTab === link.id))
                                    ? "bg-indigo-50 text-indigo-700 font-bold"
                                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                            )}
                        >
                            <link.icon className={cn("w-4.5 h-4.5 shrink-0", (link.href ? pathname === link.href : (pathname === '/admind/dashboard' && activeTab === link.id)) ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-600")} />
                            <span className="truncate">{link.label}</span>
                        </button>
                    ))}
                </div>

                {/* History Section */}
                <div className="space-y-1">
                    <h3 className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                        Recent History
                    </h3>
                    <div className="space-y-1 max-h-[250px] overflow-y-auto custom-scrollbar">
                        {historyItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    if (onSessionSelect) onSessionSelect(item.id);
                                    if (isMobile) onClose();
                                }}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-2 rounded-xl text-xs font-medium transition-all group",
                                    localStorage.getItem('admind_session_id') === item.id
                                        ? "bg-indigo-50 text-indigo-700"
                                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                <span className="text-lg opacity-70 group-hover:opacity-100">📋</span>
                                <span className="truncate flex-1 text-left">{item.filename}</span>
                            </button>
                        ))}
                        {historyItems.length === 0 && (
                            <p className="px-4 text-[10px] text-gray-400">No recent analyses</p>
                        )}
                    </div>
                </div>

                {/* Custom Contextual Content */}
                {children && (
                    <div className="pt-4 border-t border-gray-100">
                        {children}
                    </div>
                )}
            </div>

            {/* Account / Footer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                <button
                    onClick={() => {
                        localStorage.removeItem('admind_token');
                        localStorage.removeItem('admind_user');
                        localStorage.removeItem('admind_session_id');
                        router.push('/admind/login');
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-rose-500 hover:bg-rose-50 transition-all group"
                >
                    <LogOut className="w-5 h-5 text-rose-400 group-hover:text-rose-600" />
                    Logout
                </button>
            </div>
        </div>
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Mobile Overlay */}
                    {isMobile && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-40 transition-opacity"
                        />
                    )}

                    {/* Sidebar Drawer */}
                    <motion.aside
                        initial={{ x: direction === 'rtl' ? '100%' : '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: direction === 'rtl' ? '100%' : '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className={cn(
                            "fixed inset-y-0 z-50 w-72 lg:relative lg:z-auto",
                            direction === 'rtl' ? "right-0" : "left-0"
                        )}
                    >
                        {sidebarContent}
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
