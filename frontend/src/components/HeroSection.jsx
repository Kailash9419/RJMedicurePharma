import React from 'react';
import { Pill, Activity, TestTube } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-medical-lightTeal to-white py-20 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-[url('https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-medical-navy tracking-tight mb-6 leading-tight">
          Clinical Excellence meets <br className="hidden md:block"/>
          <span className="text-medical-teal text-transparent bg-clip-text bg-gradient-to-r from-medical-teal to-blue-500">
            Home Comfort
          </span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-14 font-medium">
          Experience seamless healthcare services right at your doorstep. From ordering genuine medicines to professional nursing and diagnostic labs.
        </p>

        {/* 3-Way Action Menu */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {/* Action 1: Pharmacy */}
          <div 
            className="bg-white rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100 group cursor-pointer text-left"
            onClick={() => window.open(`https://wa.me/${import.meta.env.VITE_ADMIN_WHATSAPP_NUMBER || '919876543210'}?text=Hi, I want to order some medicines.`, '_blank')}
          >
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
              <Pill className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Pharmacy Chain</h3>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
              Order medicines from our trusted chain. Fast home delivery & easy prescription upload.
            </p>
            <button className="flex items-center text-blue-600 font-bold group-hover:underline">
              Order via WhatsApp &rarr;
            </button>
          </div>

          {/* Action 2: Home Care */}
          <div 
            className="bg-white rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100 group relative overflow-hidden cursor-pointer text-left"
            onClick={() => window.open(`https://wa.me/${import.meta.env.VITE_ADMIN_WHATSAPP_NUMBER || '919876543210'}?text=Hi, I want to book a Home Nursing service.`, '_blank')}
          >
            <div className="absolute top-0 right-0 bg-medical-teal text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-sm">
              Most Requested
            </div>
            <div className="w-16 h-16 bg-teal-50 text-medical-teal rounded-2xl flex items-center justify-center mb-6 group-hover:bg-medical-teal group-hover:text-white transition-colors duration-300 shadow-sm">
              <Activity className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Home Nursing</h3>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
              Professional nursing at home. 24/7 care, post-op recovery, and critical treatments.
            </p>
            <button className="flex items-center text-medical-teal font-bold group-hover:underline">
              Book via WhatsApp &rarr;
            </button>
          </div>

          {/* Action 3: Diagnostics */}
          <div 
            className="bg-white rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100 group cursor-pointer text-left"
            onClick={() => window.open(`https://wa.me/${import.meta.env.VITE_ADMIN_WHATSAPP_NUMBER || '919876543210'}?text=Hi, I want to book a Home Diagnostic Lab Test.`, '_blank')}
          >
            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 shadow-sm">
              <TestTube className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Diagnostics</h3>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
              Home sample collection for blood and urine tests with fast digital NABL reports.
            </p>
            <button className="flex items-center text-purple-600 font-bold group-hover:underline">
              Book via WhatsApp &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
