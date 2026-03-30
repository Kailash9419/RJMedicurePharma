import React from 'react';
import { MessageCircle } from 'lucide-react';

const StickyWhatsAppButton = () => {
  const waNumber = import.meta.env.VITE_ADMIN_WHATSAPP_NUMBER || '919876543210';
  const defaultText = encodeURIComponent("Hi, I visited your website and need some assistance.");

  return (
    <a
      href={`https://wa.me/${waNumber}?text=${defaultText}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 flex items-center gap-4 z-50 group hover:-translate-y-1 transition-transform"
      aria-label="Chat with Mukesh Rawat"
    >
      <div className="bg-white text-gray-800 px-5 py-3 rounded-full shadow-2xl text-sm font-extrabold whitespace-nowrap border-2 border-green-500 animate-bounce cursor-pointer flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        Chat with Mukesh Rawat!
      </div>
      <div className="relative bg-green-500 text-white p-5 rounded-full shadow-2xl flex items-center justify-center">
        <MessageCircle className="w-8 h-8" />
        <span className="absolute inset-0 rounded-full border-[3px] border-green-400 animate-ping opacity-75"></span>
      </div>
    </a>
  );
};

export default StickyWhatsAppButton;
