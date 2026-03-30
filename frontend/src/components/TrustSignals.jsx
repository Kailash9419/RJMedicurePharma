import React from 'react';
import { ShieldCheck, Award, ThumbsUp } from 'lucide-react';

const TrustSignals = () => {
  return (
    <section className="bg-medical-navy py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors">
            <div className="bg-white/10 p-4 rounded-2xl text-medical-teal shrink-0 shadow-inner">
              <ShieldCheck className="w-10 h-10" />
            </div>
            <div>
              <h4 className="text-white font-extrabold text-[1.1rem] tracking-wide mb-2">Background-Verified Staff</h4>
              <p className="text-gray-300 text-sm leading-relaxed font-medium">
                All our nursing and clinical staff undergo rigorous background checks and continuous training.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors border-t border-white/10 md:border-t-0 md:border-l md:border-white/10">
            <div className="bg-white/10 p-4 rounded-2xl text-medical-teal shrink-0 shadow-inner">
              <Award className="w-10 h-10" />
            </div>
            <div>
              <h4 className="text-white font-extrabold text-[1.1rem] tracking-wide mb-2">NABL Standard Reports</h4>
              <p className="text-gray-300 text-sm leading-relaxed font-medium">
                Our diagnostic partner labs are strictly NABL-accredited, ensuring 100% precision.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors border-t border-white/10 md:border-t-0 md:border-l md:border-white/10">
            <div className="bg-white/10 p-4 rounded-2xl text-medical-teal shrink-0 shadow-inner">
              <ThumbsUp className="w-10 h-10" />
            </div>
            <div>
              <h4 className="text-white font-extrabold text-[1.1rem] tracking-wide mb-2">100% Genuine Medicines</h4>
              <p className="text-gray-300 text-sm leading-relaxed font-medium">
                We supply medicines directly from our own verified pharmacy chain with zero counterfeits.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
