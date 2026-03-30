import React from 'react';
import { Stethoscope, PhoneCall, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-20 mt-auto border-t-[6px] border-medical-teal relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-medical-teal/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-14 relative z-10">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-white/10 p-2.5 rounded-xl shadow-inner backdrop-blur-sm">
              <Stethoscope className="text-medical-teal w-7 h-7" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-white">
              RJMedicure<span className="text-medical-teal">Pharma</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed font-medium">
            Clinical Excellence meets Home Comfort. Your trusted, background-verified partner for seamless healthcare services at your doorstep.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-xl text-white tracking-wide">Core Services</h4>
          <ul className="space-y-4 text-[15px] font-medium text-slate-400">
            <li><a href="#" className="hover:text-medical-teal hover:pl-2 transition-all duration-300 block">Pharmacy Chain</a></li>
            <li><a href="#" className="hover:text-medical-teal hover:pl-2 transition-all duration-300 block">Home Nursing Care</a></li>
            <li><a href="#" className="hover:text-medical-teal hover:pl-2 transition-all duration-300 block">Home Diagnostic Lab</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-xl text-white tracking-wide">Quick Links</h4>
          <ul className="space-y-4 text-[15px] font-medium text-slate-400">
            <li><a href="#" className="hover:text-medical-teal hover:pl-2 transition-all duration-300 block">Upload Prescription</a></li>
            <li><a href="#" className="hover:text-medical-teal hover:pl-2 transition-all duration-300 block">Book a Test</a></li>
            <li><a href="#" className="hover:text-medical-teal hover:pl-2 transition-all duration-300 block">View Lab Reports</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-xl text-white tracking-wide">Reach Us</h4>
          <ul className="space-y-5 text-[15px] font-medium text-slate-400">
            <li className="flex items-start gap-3">
              <PhoneCall className="w-5 h-5 text-medical-teal shrink-0 mt-0.5" /> 
              <a href="tel:+919528362500" className="text-white hover:text-medical-teal transition-colors block">+91 - 9528362500</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-medical-teal shrink-0 mt-0.5" /> 
              <a href="mailto:rjmeducurepharma@gmail.com" className="text-white hover:text-medical-teal transition-colors block">rjmeducurepharma@gmail.com</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-medical-teal shrink-0 mt-0.5" /> 
              <span className="text-white leading-snug">Kaladungi Road, Near Uttrakhand Gramin Bank, Kamaluaganja, Haldwani, Uttarakhand - 263129</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="border-t border-slate-700/50 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-slate-500">
          <p>&copy; {new Date().getFullYear()} RJMedicure Pharma. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
