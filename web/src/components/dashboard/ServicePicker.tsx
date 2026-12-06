'use client';

import React from 'react';
import { Package, BarChart3, ChevronRight } from 'lucide-react';

interface ServicePickerProps {
  onSelect: (service: 'marketing' | 'inventory') => void;
}

const ServicePicker: React.FC<ServicePickerProps> = ({ onSelect }) => {
  return (
    <div className="w-full max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Marketing Service Card */}
        <button
          onClick={() => onSelect('marketing')}
          className="group relative flex flex-col items-start p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-indigo-600 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 text-left overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500 rotate-12">
            <BarChart3 size={240} className="text-indigo-600" />
          </div>

          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-indigo-100/50">
            <BarChart3 size={32} />
          </div>

          <h3 className="text-3xl font-black text-gray-900 mb-4 font-heading">Marketing Intelligence</h3>
          <p className="text-gray-500 font-medium mb-10 leading-relaxed">
            Analyze campaign performance, optimize budget allocation, and generate winning strategies with our specialized marketing brain.
          </p>

          <div className="flex items-center text-indigo-600 font-black text-lg group-hover:translate-x-2 transition-transform">
            Launch Department <ChevronRight size={22} className="ml-1" />
          </div>
        </button>

        {/* Inventory Service Card */}
        <button
          onClick={() => onSelect('inventory')}
          className="group relative flex flex-col items-start p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-emerald-600 hover:shadow-2xl hover:shadow-emerald-100 transition-all duration-500 text-left overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500 rotate-12">
            <Package size={240} className="text-emerald-600" />
          </div>

          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-emerald-100/50">
            <Package size={32} />
          </div>

          <h3 className="text-3xl font-black text-gray-900 mb-4 font-heading">Inventory Intelligence</h3>
          <p className="text-gray-500 font-medium mb-10 leading-relaxed">
            Forecast stock, scan invoices with AI, monitor orders in real time, and let intelligent automation run your supply chain.
          </p>

          <div className="flex items-center text-emerald-600 font-black text-lg group-hover:translate-x-2 transition-transform">
            Launch Department <ChevronRight size={22} className="ml-1" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default ServicePicker;
