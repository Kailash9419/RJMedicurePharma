import React from 'react';
import { Phone, Stethoscope } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="bg-medical-teal p-2 rounded-xl shadow-sm">
              <Stethoscope className="text-white w-7 h-7" />
            </div>
            <span className="font-extrabold text-2xl text-medical-navy tracking-tight">
              RJMedicure<span className="text-medical-teal">Pharma</span>
            </span>
          </div>
          
          <nav className="hidden md:flex space-x-10 font-semibold text-gray-600">
            <a href="#" className="hover:text-medical-teal transition-colors">Pharmacy Chain</a>
            <a href="#" className="hover:text-medical-teal transition-colors">Home Care</a>
            <a href="#" className="hover:text-medical-teal transition-colors">Diagnostics</a>
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+919528362500" className="flex items-center gap-2 text-medical-navy font-bold hover:text-medical-teal transition-colors group cursor-pointer border px-3 py-1.5 rounded-full shadow-sm hover:shadow-lg">
              <div className="bg-medical-lightTeal p-2 rounded-full group-hover:bg-medical-teal transition-colors">
                <Phone className="w-5 h-5 text-medical-teal group-hover:text-white transition-colors" />
              </div>
              <span className="tracking-wide">+91 - 9528362500</span>
            </a>
            <button className="bg-medical-navy text-white px-7 py-2.5 rounded-full font-semibold hover:bg-medical-teal transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Quick Book
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
