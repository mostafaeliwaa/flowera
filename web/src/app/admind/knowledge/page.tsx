'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AdMindSidebar } from '@/components/dashboard/AdMindSidebar';
import { AdMindAPI } from '@/lib/api';
import { useTranslation } from '@/hooks/useTranslation';
import { useLocale } from '@/contexts/LocaleContext';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { Save, Brain, History, User, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KnowledgeFile {
  file_name: string;
  content: string;
  updated_at: string;
}

export default function KnowledgePage() {
  const { t } = useTranslation();
  const { direction } = useLocale();
  const [showSidebar, setShowSidebar] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [knowledge, setKnowledge] = useState<KnowledgeFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<string>('MEMORY.md');
  const [editContent, setEditContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    fetchKnowledge();
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) setShowSidebar(true);
      else setShowSidebar(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchKnowledge = async () => {
    setIsLoading(true);
    try {
      const data = await AdMindAPI.getKnowledge();
      if (data.status === 'success') {
        setKnowledge(data.knowledge);
        // Find the currently selected file in the NEW data
        const current = data.knowledge.find((f: any) => f.file_name === selectedFile);
        if (current) {
          setEditContent(current.content);
        } else if (data.knowledge.length > 0) {
          // Fallback if selected file not found but we have others
          setSelectedFile(data.knowledge[0].file_name);
          setEditContent(data.knowledge[0].content);
        }
      }
    } catch (err) {
      console.error('Failed to fetch knowledge:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus('idle');
    try {
      const data = await AdMindAPI.updateKnowledge(selectedFile, editContent);
      if (data.status === 'success') {
        setSaveStatus('success');
        // Refresh knowledge list
        const updated = knowledge.map(f => f.file_name === selectedFile ? { ...f, content: editContent } : f);
        setKnowledge(updated);
      } else {
        setSaveStatus('error');
      }
    } catch (err) {
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleFileSelect = (fileName: string) => {
    setSelectedFile(fileName);
    const file = knowledge.find(f => f.file_name === fileName);
    if (file) setEditContent(file.content);
  };

  const getFileIcon = (fileName: string) => {
    switch (fileName) {
      case 'SOUL.md': return <Brain className="w-4 h-4" />;
      case 'MEMORY.md': return <History className="w-4 h-4" />;
      case 'USER.md': return <User className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-screen bg-slate-50 flex overflow-hidden" dir={direction}>
      <AdMindSidebar 
        isOpen={showSidebar} 
        onClose={() => setShowSidebar(false)} 
        isMobile={isMobile}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSidebar(!showSidebar)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <FileText className="w-6 h-6 text-slate-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Brain className="w-6 h-6 text-indigo-600" />
                Knowledge Base
              </h1>
              <p className="text-xs text-slate-500 font-medium">OpenClaw Autonomous Brain Infrastructure</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button
              onClick={handleSave}
              disabled={isSaving}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-md active:scale-95",
                saveStatus === 'success' ? "bg-emerald-500 text-white" :
                saveStatus === 'error' ? "bg-rose-500 text-white" :
                "bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50"
              )}
            >
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 
               saveStatus === 'success' ? <CheckCircle className="w-4 h-4" /> :
               saveStatus === 'error' ? <AlertCircle className="w-4 h-4" /> :
               <Save className="w-4 h-4" />}
              {isSaving ? 'Saving...' : saveStatus === 'success' ? 'Saved' : saveStatus === 'error' ? 'Error' : 'Save Changes'}
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden p-6 gap-6">
          {/* File Browser */}
          <div className="w-64 flex-shrink-0 flex flex-col gap-2">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Knowledge Files</h3>
            {['MEMORY.md', 'USER.md'].map((fileName) => (
              <button
                key={fileName}
                onClick={() => handleFileSelect(fileName)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
                  selectedFile === fileName 
                    ? "bg-white text-indigo-700 shadow-sm border-l-4 border-indigo-600" 
                    : "text-slate-600 hover:bg-white/50 hover:text-slate-900"
                )}
              >
                {getFileIcon(fileName)}
                {fileName}
              </button>
            ))}
            
            <div className="mt-auto p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <h4 className="text-xs font-bold text-indigo-900 mb-1">Quick Tip</h4>
              <p className="text-[10px] text-indigo-700 leading-relaxed">
                These files define your AI&apos;s personality and memory. Be specific to get better insights.
              </p>
            </div>
          </div>

          {/* Editor */}
          <div className="flex-1 flex flex-col bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-4 text-xs font-mono text-slate-500">{selectedFile}</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400">Markdown Format Supported</div>
            </div>
            
            {isLoading ? (
              <div className="flex-1 flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
              </div>
            ) : (
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                spellCheck={false}
                className="flex-1 p-8 font-mono text-sm text-slate-800 resize-none focus:outline-none bg-slate-50/30"
                placeholder={`# ${selectedFile}\nWrite the content of your knowledge file here...`}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
