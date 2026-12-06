'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Loader2, ArrowRight, AlertCircle, UserPlus, LogIn } from 'lucide-react';
import { AdMindAPI } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';
import { useLocale } from '@/contexts/LocaleContext';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import ServicePicker from '@/components/dashboard/ServicePicker';
import CompanyForm from '@/components/dashboard/CompanyForm';

type OnboardingStep = 'service-picker' | 'auth' | 'company-form';
type AuthMode = 'login' | 'signup';

export default function AdMindLoginPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  
  const [step, setStep] = useState<OnboardingStep>('auth');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleServiceSelect = (service: 'marketing' | 'inventory') => {
    if (service === 'marketing') {
      setStep('auth');
    } else {
      router.push('/supplymind/login');
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (authMode === 'login') {
        const response = await AdMindAPI.login(email, password);
        if (response.status === 'success') {
          localStorage.setItem('admind_token', response.token);
          localStorage.setItem('admind_user', JSON.stringify(response.user));
          router.push('/admind/dashboard');
        } else {
          setError(response.message || "Invalid credentials");
        }
      } else {
        // Signup logic
        const response = await AdMindAPI.signup(name, email, password);
        if (response.status === 'success') {
          localStorage.setItem('admind_token', response.token);
          localStorage.setItem('admind_user', JSON.stringify(response.user));
          setStep('company-form');
        } else {
          setError(response.message || "Signup failed");
        }
      }
    } catch (err: any) {
      setError(err.message || "Connection error. Please ensure the backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompanySubmit = (data: any) => {
    localStorage.setItem('admind_company', JSON.stringify(data));
    router.push('/admind/dashboard');
  };

  const handleSkipCompany = () => {
    router.push('/admind/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center py-12 px-4" dir={direction}>
      <AnimatePresence mode="wait">
        {step === 'service-picker' && (
          <motion.div
            key="service-picker"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-5xl"
          >
            <div className="flex justify-center mb-8">
                <LanguageSwitcher />
            </div>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-black text-gray-900 font-heading mb-4">Choose Your Solution</h1>
                <p className="text-gray-500 font-medium max-w-lg mx-auto">Select the specialized AI department you&apos;d like to access. Our agents are ready to optimize your business.</p>
            </div>
            <ServicePicker onSelect={handleServiceSelect} />
          </motion.div>
        )}

        {step === 'auth' && (
          <motion.div
            key="auth"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-indigo-100">
                {authMode === 'login' ? <LogIn size={40} /> : <UserPlus size={40} />}
              </div>
              <h1 className="font-heading text-4xl font-black text-gray-900 mb-2">
                {authMode === 'login' ? 'Welcome Back' : 'Get Started'}
              </h1>
              <p className="font-medium text-gray-500">
                {authMode === 'login' ? 'Login to access your marketing brain' : 'Create your account to start optimizing'}
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-5 bg-white p-8 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-50">
              {authMode === 'signup' && (
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-600 transition-all font-medium text-gray-900"
                    required
                  />
                </div>
              )}
              
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-600 transition-all font-medium text-gray-900"
                  required
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-600 transition-all font-medium text-gray-900"
                  required
                />
              </div>

              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-rose-50 border border-rose-100 rounded-2xl p-4 flex items-center gap-3 text-rose-600 text-sm font-bold"
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    {authMode === 'login' ? 'Sign In' : 'Create Account'}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-500 font-medium">
                {authMode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                  className="text-indigo-600 font-black hover:underline"
                >
                  {authMode === 'login' ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
              <button 
                onClick={() => setStep('service-picker')}
                className="mt-6 text-sm font-bold text-gray-400 hover:text-gray-600"
              >
                ← Change Service
              </button>
            </div>
          </motion.div>
        )}

        {step === 'company-form' && (
          <motion.div
            key="company-form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-2xl"
          >
            <div className="text-center mb-10">
                <h1 className="text-4xl font-black text-gray-900 font-heading mb-2">Build Your Profile</h1>
                <p className="text-gray-500 font-medium">Tell us about your business to help the AI understand your context.</p>
            </div>
            <CompanyForm onSubmit={handleCompanySubmit} onSkip={handleSkipCompany} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

