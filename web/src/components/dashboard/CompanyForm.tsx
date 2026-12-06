'use client';

import React, { useState } from 'react';
import { Building2, Globe, MapPin, Users, Calendar, ArrowRight } from 'lucide-react';

interface CompanyFormProps {
  onSubmit: (data: any) => void;
  onSkip: () => void;
}

const CompanyForm: React.FC<CompanyFormProps> = ({ onSubmit, onSkip }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    website: '',
    industry: '',
    country: '',
    teamSize: '',
    foundedDate: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white rounded-3xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Build Your Identity</h2>
        <p className="text-gray-600">Tell us about your business to personalize your AI experience.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Company Name */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Building2 size={16} className="text-indigo-600" />
              Company Name
            </label>
            <input
              type="text"
              name="companyName"
              required
              placeholder="e.g. Acme Corp"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>

          {/* Website */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Globe size={16} className="text-indigo-600" />
              Website
            </label>
            <input
              type="url"
              name="website"
              placeholder="https://example.com"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          {/* Industry */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Building2 size={16} className="text-indigo-600" />
              Industry
            </label>
            <select
              name="industry"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={formData.industry}
              onChange={handleChange}
            >
              <option value="">Select Industry</option>
              <option value="ecommerce">E-commerce</option>
              <option value="saas">SaaS</option>
              <option value="fintech">Fintech</option>
              <option value="health">Healthcare</option>
              <option value="realestate">Real Estate</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Country */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <MapPin size={16} className="text-indigo-600" />
              Location
            </label>
            <input
              type="text"
              name="country"
              placeholder="e.g. Egypt"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={formData.country}
              onChange={handleChange}
            />
          </div>

          {/* Team Size */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Users size={16} className="text-indigo-600" />
              Team Size
            </label>
            <select
              name="teamSize"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={formData.teamSize}
              onChange={handleChange}
            >
              <option value="">Select Size</option>
              <option value="1-10">1-10 employees</option>
              <option value="11-50">11-50 employees</option>
              <option value="51-200">51-200 employees</option>
              <option value="201+">201+ employees</option>
            </select>
          </div>

          {/* Founded Date */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Calendar size={16} className="text-indigo-600" />
              Founded
            </label>
            <input
              type="date"
              name="foundedDate"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={formData.foundedDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="pt-4 flex flex-col gap-4">
          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
          >
            Launch Experience <ArrowRight size={20} />
          </button>
          
          <button
            type="button"
            onClick={onSkip}
            className="w-full py-3 bg-transparent text-gray-500 font-semibold rounded-xl hover:text-gray-700 transition-all text-sm"
          >
            I&apos;ll do this later, take me to dashboard
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyForm;
