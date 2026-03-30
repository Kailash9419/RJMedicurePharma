import React, { useState } from 'react';
import { Calendar, MapPin, Stethoscope, ChevronRight, CheckCircle } from 'lucide-react';
import axios from 'axios';

const InteractiveServiceForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    address: '',
    name: '',
    phone: ''
  });

  const handleNext = () => setStep(prev => Math.min(prev + 1, 3));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Safety Fallback Strategy: Always trigger the WhatsApp Redirect
    const waNumber = import.meta.env.VITE_ADMIN_WHATSAPP_NUMBER || '919528362500';
    const msg = `*New Booking Request*%0A%0A*Name*: ${formData.name}%0A*Service*: ${formData.service}%0A*Date*: ${formData.date} at ${formData.time}%0A*Phone*: ${formData.phone}%0A*Address*: ${formData.address}`;
    const triggerRedirect = () => {
      setStep(4);
      setTimeout(() => {
        window.open(`https://wa.me/${waNumber}?text=${msg}`, '_blank');
      }, 1500);
    };

    try {
      await axios.post('http://localhost:5000/api/bookings', formData);
      triggerRedirect();
    } catch (err) {
      console.error("Booking API Error from Node Backend (MongoDB offline?):", err);
      // Force UI to success state anyway to capture the user!
      triggerRedirect();
    }
  };

  return (
    <section className="py-24 bg-white" id="book-service">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-medical-teal font-bold tracking-wider uppercase text-sm mb-2 block">Easy Booking</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-medical-navy mb-4">Book a Service</h2>
          <p className="text-gray-500 text-lg">Fast, secure 3-step booking process.</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-8 md:p-14">
          
          {step < 4 && (
            <div className="flex items-center justify-between mb-12 relative border-b border-gray-100 pb-10">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full -z-10"></div>
              <div 
                className="absolute top-1/2 left-0 h-1 bg-medical-teal -translate-y-1/2 transition-all duration-500 rounded-full -z-10"
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              ></div>
              
              {[
                { num: 1, label: 'Service', icon: <Stethoscope size={20}/> },
                { num: 2, label: 'Date / Time', icon: <Calendar size={20}/> },
                { num: 3, label: 'Details', icon: <MapPin size={20}/> }
              ].map((s) => (
                <div key={s.num} className="flex flex-col items-center">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-md transition-colors duration-500 ${step >= s.num ? 'bg-medical-teal text-white' : 'bg-white text-gray-400 border-2 border-gray-100'}`}>
                    {s.icon}
                  </div>
                  <span className={`mt-4 text-sm font-bold tracking-wide ${step >= s.num ? 'text-medical-navy' : 'text-gray-400'}`}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Step 1: Services */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl font-bold text-gray-800 mb-8">Which service do you need?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {['Pharmacy Chain', 'Home Nursing Care', 'Diagnostic Lab'].map(srv => (
                  <button
                    key={srv}
                    onClick={() => setFormData({...formData, service: srv})}
                    className={`p-6 rounded-2xl border-2 text-left font-bold text-lg transition-all ${formData.service === srv ? 'border-medical-teal bg-medical-lightTeal text-medical-teal scale-[1.02] shadow-md' : 'border-gray-100 text-gray-500 bg-gray-50 hover:border-gray-300 hover:bg-white'}`}
                  >
                    {srv}
                  </button>
                ))}
              </div>
              <div className="flex justify-end">
                <button 
                  disabled={!formData.service}
                  onClick={handleNext}
                  className="bg-medical-navy text-white px-10 py-4 rounded-full font-bold hover:bg-medical-teal transition-colors disabled:opacity-50 disabled:hover:bg-medical-navy flex items-center gap-2 shadow-lg hover:shadow-xl"
                >
                  Continue <ChevronRight size={20}/>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Date/Time */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="text-2xl font-bold text-gray-800 mb-8">When do you need it?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div>
                  <label className="block text-sm font-bold tracking-wide text-gray-700 mb-3">Preferred Date</label>
                  <input 
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-100 p-5 rounded-2xl bg-gray-50 focus:border-medical-teal focus:bg-white focus:ring-0 outline-none transition-colors text-lg font-medium text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold tracking-wide text-gray-700 mb-3">Preferred Time</label>
                  <input 
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-100 p-5 rounded-2xl bg-gray-50 focus:border-medical-teal focus:bg-white focus:ring-0 outline-none transition-colors text-lg font-medium text-gray-800"
                  />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <button onClick={handleBack} className="text-gray-400 font-bold hover:text-medical-navy transition-colors px-4 py-2">Back</button>
                <button 
                  disabled={!formData.date || !formData.time}
                  onClick={handleNext}
                  className="bg-medical-navy text-white px-10 py-4 rounded-full font-bold hover:bg-medical-teal transition-colors disabled:opacity-50 disabled:hover:bg-medical-navy flex items-center gap-2 shadow-lg hover:shadow-xl"
                >
                  Continue <ChevronRight size={20}/>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Details */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="text-2xl font-bold text-gray-800 mb-8">Confirm your details</h3>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <label className="block text-sm font-bold tracking-wide text-gray-700 mb-3">Full Name</label>
                    <input 
                      type="text" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required
                      className="w-full border-2 border-gray-100 p-5 rounded-2xl bg-gray-50 focus:border-medical-teal focus:bg-white outline-none text-lg font-medium text-gray-800 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold tracking-wide text-gray-700 mb-3">Phone Number</label>
                    <input 
                      type="tel" name="phone" placeholder="+1 234 567 8900" value={formData.phone} onChange={handleChange} required
                      className="w-full border-2 border-gray-100 p-5 rounded-2xl bg-gray-50 focus:border-medical-teal focus:bg-white outline-none text-lg font-medium text-gray-800 transition-colors"
                    />
                  </div>
                </div>
                <div className="mb-10">
                  <label className="block text-sm font-bold tracking-wide text-gray-700 mb-3">Full Address</label>
                  <textarea 
                    name="address" rows="3" placeholder="123 Health Ave, Apt 4B" value={formData.address} onChange={handleChange} required
                    className="w-full border-2 border-gray-100 p-5 rounded-2xl bg-gray-50 focus:border-medical-teal focus:bg-white outline-none text-lg font-medium text-gray-800 resize-none transition-colors"
                  ></textarea>
                </div>
                <div className="flex justify-between items-center">
                  <button type="button" onClick={handleBack} className="text-gray-400 font-bold hover:text-medical-navy transition-colors px-4 py-2">Back</button>
                  <button 
                    type="submit"
                    className="bg-medical-teal text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <div className="text-center py-12 animate-in zoom-in duration-500">
              <div className="bg-emerald-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <CheckCircle className="w-12 h-12 text-emerald-500" />
              </div>
              <h3 className="text-4xl font-extrabold text-medical-navy mb-4">Request Received!</h3>
              <p className="text-gray-500 text-lg mb-10 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-bold text-gray-800">{formData.name}</span>. We've received your request for <span className="font-bold text-medical-teal">{formData.service}</span>. <br/><br/>
                <span className="text-emerald-600 font-bold">Redirecting you to our WhatsApp automatically...</span>
              </p>
              <button 
                onClick={() => {
                  setStep(1);
                  setFormData({service: '', date: '', time: '', address: '', name: '', phone: ''});
                }}
                className="text-medical-navy font-bold hover:underline px-6 py-2"
              >
                Book another service
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InteractiveServiceForm;
