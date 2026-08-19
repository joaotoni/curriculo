import React from "react";
import { FaWhatsapp } from "react-icons/fa";

interface WhatsAppButtonProps {
  phoneNumber: string;
  message: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ phoneNumber, message }) => {
  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 px-6 py-3 rounded border border-outline-variant text-on-surface font-label-mono text-label-mono transition-all hover:border-primary-container hover:text-primary-container hover:scale-105 active:scale-95"
    >
      <FaWhatsapp size={18} />
      WhatsApp
    </button>
  );
};

export default WhatsAppButton;
