import React from "react";
import { FaEnvelope } from "react-icons/fa";

interface EmailButtonProps {
  email: string;
  subject: string;
  body: string;
}

const EmailButton: React.FC<EmailButtonProps> = ({ email, subject, body }) => {
  const handleClick = () => {
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 px-6 py-3 rounded border border-outline-variant text-on-surface font-label-mono text-label-mono transition-all hover:border-primary-container hover:text-primary-container hover:scale-105 active:scale-95"
    >
      <FaEnvelope size={18} />
      Email
    </button>
  );
};

export default EmailButton;
