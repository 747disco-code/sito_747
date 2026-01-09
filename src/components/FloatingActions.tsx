import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingActions: React.FC = () => {
  const phoneNumber = "+393471811119";
  const whatsappMessage = encodeURIComponent("Ciao! Vorrei informazioni per una festa al 747 Disco");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* Phone Button */}
      <a
        href={`tel:${phoneNumber}`}
        className="group flex items-center justify-center w-14 h-14 bg-black border-2 border-[#D4AF37] rounded-full shadow-lg hover:bg-[#D4AF37] transition-all duration-300 transform hover:scale-110"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6 text-[#D4AF37] group-hover:text-black transition-colors duration-300" />
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber.replace('+', '')}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center w-14 h-14 bg-[#25D366] border-2 border-black rounded-full shadow-lg hover:bg-[#128C7E] transition-all duration-300 transform hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  );
};

export default FloatingActions;
