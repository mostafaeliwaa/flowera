'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    ArrowLeft,
    Check,
    Brain,
    Sparkles,
    Loader2,
    FileText
} from 'lucide-react';
import { AdMindAPI } from '@/lib/api';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

const isArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

const PreCampaignScreen: React.FC = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<string | null>(null);

    const [answers, setAnswers] = useState({
        Platform_Name: '',
        interest: '',
        Objective: '',
        Gender: '',
        Age_Group: '',
        Total_Budget: 1000,
        duration_days: 7,
    });

    const totalSteps = 3;

    const handleNext = () => {
        if (step < totalSteps) setStep(step + 1);
        else generateStrategy();
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const generateStrategy = async () => {
        setLoading(true);
        try {
            const res = await AdMindAPI.plan(answers);
            if (res.status === 'success') {
                setResult(res.result);
                setStep(4);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleContinueInChat = async () => {
        if (!result) return;
        setLoading(true);
        try {
            const planName = `${answers.Platform_Name} - ${answers.Objective}`;
            const res = await AdMindAPI.createFromPlan(result, planName);
            if (res.status === 'success') {
                localStorage.setItem('admind_session_id', res.session_id);
                // We'll need a way to tell the parent to switch tabs
                window.location.reload(); // Temporary till we have better state management
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-black text-gray-900 font-heading">Campaign Strategist</h1>
                <p className="text-gray-500 font-medium">Generate AI-powered marketing strategies based on your goals.</p>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
                {/* Progress Bar */}
                <div className="h-2 w-full bg-gray-50">
                    <motion.div 
                        className="h-full bg-indigo-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${(Math.min(step, totalSteps) / totalSteps) * 100}%` }}
                    />
                </div>

                <div className="flex-1 p-8 md:p-12">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div key="step1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-8">
                                <div className="space-y-2">
                                    <h4 className="text-2xl font-black text-gray-900 font-heading">Campaign Basics</h4>
                                    <p className="text-gray-500 font-medium">Select the platform and define your main objective.</p>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Platform Name</p>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {['facebook', 'instagram', 'google ads', 'linkedin ads', 'tiktok ads', 'twitter'].map((p) => (
                                                <button
                                                    key={p}
                                                    onClick={() => setAnswers({ ...answers, Platform_Name: p })}
                                                    className={cn(
                                                        "p-4 rounded-2xl border-2 text-center transition-all font-bold capitalize",
                                                        answers.Platform_Name === p
                                                            ? "border-indigo-600 bg-indigo-50 text-indigo-600 shadow-sm shadow-indigo-100"
                                                            : "border-gray-50 bg-gray-50 text-gray-500 hover:border-gray-200"
                                                    )}
                                                >
                                                    {p}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Campaign Objective</p>
                                        <div className="grid grid-cols-2 gap-3">
                                            {['brand awareness', 'product launch', 'increase sales', 'market expansion'].map((o) => (
                                                <button
                                                    key={o}
                                                    onClick={() => setAnswers({ ...answers, Objective: o })}
                                                    className={cn(
                                                        "p-4 rounded-2xl border-2 text-center transition-all font-bold capitalize",
                                                        answers.Objective === o
                                                            ? "border-indigo-600 bg-indigo-50 text-indigo-600 shadow-sm shadow-indigo-100"
                                                            : "border-gray-50 bg-gray-50 text-gray-500 hover:border-gray-200"
                                                    )}
                                                >
                                                    {o}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div key="step2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-8">
                                <div className="space-y-2">
                                    <h4 className="text-2xl font-black text-gray-900 font-heading">Targeting Details</h4>
                                    <p className="text-gray-500 font-medium">Who should see your ads and what are they interested in?</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="space-y-3">
                                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Specific Interest</label>
                                        <select 
                                            value={answers.interest}
                                            onChange={(e) => setAnswers({ ...answers, interest: e.target.value })}
                                            className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-indigo-600 focus:ring-0 transition-all font-bold text-gray-700"
                                        >
                                            <option value="">Select Interest</option>
                                            {['health', 'home', 'food', 'fashion', 'technology'].map(i => (
                                                <option key={i} value={i}>{i.charAt(0).toUpperCase() + i.slice(1)}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-3">
                                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Target Gender</label>
                                            <div className="grid grid-cols-3 gap-2">
                                                {['all', 'male', 'female'].map((g) => (
                                                    <button
                                                        key={g}
                                                        onClick={() => setAnswers({ ...answers, Gender: g })}
                                                        className={cn(
                                                            "p-4 rounded-2xl border-2 text-center transition-all font-bold capitalize",
                                                            answers.Gender === g
                                                                ? "border-indigo-600 bg-indigo-50 text-indigo-600 shadow-sm shadow-indigo-100"
                                                                : "border-gray-50 bg-gray-50 text-gray-500 hover:border-gray-200"
                                                        )}
                                                    >
                                                        {g}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Age Group</label>
                                            <select 
                                                value={answers.Age_Group}
                                                onChange={(e) => setAnswers({ ...answers, Age_Group: e.target.value })}
                                                className="w-full p-4.5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-indigo-600 focus:ring-0 transition-all font-bold text-gray-700"
                                            >
                                                <option value="">Select Age Group</option>
                                                <option value="18-24">18-24</option>
                                                <option value="18-35">18-35</option>
                                                <option value="25-44">25-44</option>
                                                <option value="45+">45+</option>
                                                <option value="all">All Ages</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div key="step3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-8">
                                <div className="space-y-2">
                                    <h4 className="text-2xl font-black text-gray-900 font-heading">Budget & Summary</h4>
                                    <p className="text-gray-500 font-medium">Define your investment and review your configuration.</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        <div className="space-y-3">
                                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Total Budget ($)</label>
                                            <input
                                                type="number"
                                                value={answers.Total_Budget}
                                                onChange={(e) => setAnswers({ ...answers, Total_Budget: parseInt(e.target.value) || 0 })}
                                                className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-indigo-600 focus:ring-0 transition-all font-bold text-xl text-gray-900"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Duration (Days)</label>
                                            <input
                                                type="number"
                                                value={answers.duration_days}
                                                onChange={(e) => setAnswers({ ...answers, duration_days: parseInt(e.target.value) || 0 })}
                                                className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-indigo-600 focus:ring-0 transition-all font-bold text-xl text-gray-900"
                                            />
                                        </div>
                                    </div>
                                    <div className="p-8 bg-gray-900 rounded-[2.5rem] text-white space-y-6 shadow-xl shadow-gray-200">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Sparkles className="w-5 h-5 text-indigo-400" />
                                            <h5 className="text-xs font-black text-indigo-400 uppercase tracking-widest">Configuration Summary</h5>
                                        </div>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Strategy</p>
                                                <p className="text-lg font-bold capitalize">{answers.Platform_Name || '---'} • {answers.Objective || '---'}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Targeting</p>
                                                <p className="text-gray-200 font-medium">{answers.interest || '---'} • {answers.Age_Group || '---'} • {answers.Gender || '---'}</p>
                                            </div>
                                            <div className="pt-4 border-t border-white/10">
                                                <p className="text-indigo-400 font-black text-sm">Ready for AI Generation</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="result"
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className={cn("space-y-8", isArabic(result || '') ? "text-right" : "text-left")}
                                dir={isArabic(result || '') ? "rtl" : "ltr"}
                            >
                                <div className="flex items-center gap-4 p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                                        <Check className="w-6 h-6" />
                                    </div>
                                    <p className="font-bold text-emerald-800">
                                        {isArabic(result || '') ? "تم توليد الاستراتيجية بنجاح" : "Strategy Generated Successfully"}
                                    </p>
                                </div>

                                <div className={cn("bg-gray-50 p-8 md:p-12 rounded-[2.5rem] border border-gray-100 prose prose-indigo max-w-none prose-p:text-gray-600 prose-headings:font-black prose-headings:text-gray-900", isArabic(result || '') ? "text-right" : "text-left")}>
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                        {result || ''}
                                    </ReactMarkdown>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer Controls */}
                <div className="p-8 border-t border-gray-50 bg-white/50 flex items-center justify-between">
                    <button
                        onClick={handleBack}
                        disabled={step === 1 || loading}
                        className={cn(
                            "flex items-center gap-2 font-bold px-6 py-3 rounded-xl transition-all",
                            step === 1 || loading ? "text-gray-300 pointer-events-none" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                        )}
                    >
                        <ArrowLeft className="w-4 h-4" /> Back
                    </button>

                    {step <= totalSteps ? (
                        <button
                            onClick={handleNext}
                            disabled={loading || (step === 1 && (!answers.Platform_Name || !answers.Objective)) || (step === 2 && (!answers.interest || !answers.Age_Group || !answers.Gender)) || (step === 3 && (answers.Total_Budget <= 0 || answers.duration_days <= 0))}
                            className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50 disabled:shadow-none"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" /> Analyzing...
                                </>
                            ) : (
                                <>
                                    {step === totalSteps ? 'Generate Strategy' : 'Continue'} <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    ) : (
                        <div className="flex gap-4">
                            <button
                                onClick={handleContinueInChat}
                                disabled={loading}
                                className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-2"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Brain className="w-5 h-5" /> Continue in Chat</>}
                            </button>
                            <button
                                onClick={() => setStep(1)}
                                className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all"
                            >
                                Create New
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PreCampaignScreen;
