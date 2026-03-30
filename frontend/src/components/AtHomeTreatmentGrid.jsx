import React from 'react';

const treatments = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Qualified Nurses',
    desc: '12/24 hour shifts for dedicated elderly and patient care by our thoroughly vetted and certified professionals.',
    colorClass: 'bg-emerald-50 text-emerald-600',
    hoverBg: 'group-hover:bg-emerald-600'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Clinical Procedures',
    desc: 'Specialized IV Infusions, Catheterization, and advanced wound dressing directly in the comfort of your home.',
    colorClass: 'bg-rose-50 text-rose-600',
    hoverBg: 'group-hover:bg-rose-600'
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Lab Services',
    desc: 'Hygienic sample collection for comprehensive Blood/Urine tests by expert phlebotomists.',
    colorClass: 'bg-indigo-50 text-indigo-600',
    hoverBg: 'group-hover:bg-indigo-600'
  }
];

const AtHomeTreatmentGrid = () => {
  return (
    <section className="py-24 bg-white relative">
      {/* Decorative dots background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-medical-teal font-bold tracking-wider uppercase text-sm mb-2 block">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-medical-navy mb-6">
            Comprehensive At-Home Treatments
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Avoid hospital waiting rooms. Our certified experts deliver premium medical care directly to your living room.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {treatments.map((treatment, idx) => (
            <div 
              key={idx} 
              className="group p-10 rounded-[2rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-sm transition-colors duration-300 ${treatment.colorClass} ${treatment.hoverBg} group-hover:text-white`}>
                {treatment.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{treatment.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {treatment.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AtHomeTreatmentGrid;
