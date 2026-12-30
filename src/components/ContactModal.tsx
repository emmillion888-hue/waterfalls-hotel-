import React, { useState } from 'react';
import { X, Phone, MessageCircle, Send, MapPin, CheckCircle, ExternalLink, Mail, Landmark, Copy } from 'lucide-react';
import { LODGE_PHONE, WHATSAPP_PHONE, WHATSAPP_LINK, TELEGRAM_LINK, LODGE_ADDRESS, GOOGLE_MAPS_LINK, MAP_COORDINATES, ADMIN_EMAIL, BANK_DETAILS } from '../data/lodgeData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  if (!isOpen) return null;

  const handleCopyAccount = () => {
    navigator.clipboard?.writeText(BANK_DETAILS.accountNumber).catch(() => {});
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Open mail client addressed to concierge email
    const subject = encodeURIComponent(`Lodge Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`);
    window.location.href = `mailto:${ADMIN_EMAIL}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${MAP_COORDINATES.lat},${MAP_COORDINATES.lng}&z=16&output=embed`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-200 flex flex-col max-h-[92vh] text-[#1E1E1E]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#1E1E1E] text-white flex items-center justify-between border-b border-gray-200">
          <div>
            <span className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Get In Touch</span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">Contact A Lodge Zambia</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close contact modal"
            className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-6 bg-white">
          {/* Direct channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={`tel:${LODGE_PHONE.replace(/\s+/g, '')}`}
              className="p-3 rounded-2xl border border-gray-200 bg-[#FAFAFA] hover:bg-white flex flex-col items-center justify-center text-center transition-all group shadow-sm hover:shadow-md overflow-hidden"
            >
              <Phone className="w-4 h-4 text-[#EE2B47] mb-1" />
              <span className="text-xs sm:text-sm font-bold text-[#1E1E1E]">{LODGE_PHONE}</span>
              <span className="text-[10px] sm:text-xs text-[#64748B]">Phone Call</span>
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-2xl border border-gray-200 bg-[#FAFAFA] hover:bg-white flex flex-col items-center justify-center text-center transition-all group shadow-sm hover:shadow-md overflow-hidden"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] mb-1" />
              <span className="text-xs sm:text-sm font-bold text-[#1E1E1E]">{WHATSAPP_PHONE}</span>
              <span className="text-[10px] sm:text-xs text-[#64748B]">WhatsApp Chat</span>
            </a>

            <a
              href={`mailto:${ADMIN_EMAIL}`}
              className="p-3 rounded-2xl border border-gray-200 bg-[#FAFAFA] hover:bg-white flex flex-col items-center justify-center text-center transition-all group shadow-sm hover:shadow-md overflow-hidden"
            >
              <Mail className="w-4 h-4 text-[#EE2B47] mb-1" />
              <span className="text-xs sm:text-sm font-bold text-[#1E1E1E]" title={ADMIN_EMAIL}>Email Concierge</span>
              <span className="text-[10px] text-[#64748B] truncate max-w-full">{ADMIN_EMAIL}</span>
            </a>

            <a
              href={TELEGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-2xl border border-gray-200 bg-[#FAFAFA] hover:bg-white flex flex-col items-center justify-center text-center transition-all group shadow-sm hover:shadow-md"
            >
              <Send className="w-4 h-4 text-[#EE2B47] mb-1" />
              <span className="text-xs sm:text-sm font-bold text-[#1E1E1E]">Telegram</span>
              <span className="text-[10px] sm:text-xs text-[#64748B]">Direct Message</span>
            </a>
          </div>

          {/* Official Bank Account for 50% Deposits */}
          <div className="bg-[#1E1E1E] text-white p-4 rounded-2xl border border-red-500/30 space-y-2 shadow-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center space-x-2">
                <Landmark className="w-4 h-4 text-[#EE2B47]" />
                <span className="text-xs sm:text-sm font-bold text-white">50% Down Payment Bank Deposit Account</span>
              </div>
              <button
                type="button"
                onClick={handleCopyAccount}
                className="bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-[11px] sm:text-xs px-3 py-1 rounded-lg transition-colors flex items-center space-x-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>{copiedAccount ? 'Copied!' : 'Copy Account'}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] sm:text-xs">
              <div>
                <span className="text-gray-400 block text-[10px] sm:text-[11px]">Bank</span>
                <span className="font-bold text-white">{BANK_DETAILS.bankName}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] sm:text-[11px]">Account Name</span>
                <span className="font-bold text-white">{BANK_DETAILS.accountName}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] sm:text-[11px]">Account Number</span>
                <span className="font-black text-red-300 font-mono">{BANK_DETAILS.accountNumber}</span>
              </div>
            </div>
          </div>

          {/* Location & Map Section */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#FAFAFA] rounded-2xl text-[#1E1E1E] text-xs border border-gray-200">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#EE2B47] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1E1E1E] text-sm lg:text-base">Official Address:</p>
                  <p className="text-[#64748B] font-medium text-xs sm:text-sm">{LODGE_ADDRESS}</p>
                  <p className="text-[11px] sm:text-xs text-[#64748B] mt-0.5">
                    Coordinates: {MAP_COORDINATES.lat}, {MAP_COORDINATES.lng}
                  </p>
                </div>
              </div>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1E1E1E] hover:bg-black text-white px-4 py-2.5 rounded-full text-xs font-extrabold inline-flex items-center space-x-1.5 shrink-0 self-start sm:self-center transition-all shadow-sm"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#EE2B47]" />
              </a>
            </div>

            {/* Embedded Google Maps Pin Widget */}
            <div className="w-full h-48 rounded-2xl overflow-hidden border border-gray-200 shadow-inner relative bg-[#FAFAFA]">
              <iframe
                title="A Lodge Zambia Location Pin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src={mapEmbedUrl}
              />
            </div>
          </div>

          {/* Reservation form */}
          {submitted ? (
            <div className="p-8 bg-[#FAFAFA] border border-gray-200 rounded-2xl text-center space-y-2">
              <CheckCircle className="w-10 h-10 text-[#EE2B47] mx-auto" />
              <h3 className="font-bold text-[#1E1E1E] text-lg">Message Sent Successfully!</h3>
              <p className="text-xs sm:text-sm text-[#64748B]">Our Lusaka reservations team will get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <h3 className="text-xs font-bold text-[#1E1E1E] uppercase tracking-wider">Send a Message / Reservation Request</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-gray-300 rounded-xl text-[#1E1E1E] focus:outline-none focus:ring-2 focus:ring-[#1E1E1E]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-gray-300 rounded-xl text-[#1E1E1E] focus:outline-none focus:ring-2 focus:ring-[#1E1E1E]"
                />
              </div>
              <input
                type="tel"
                placeholder="Phone / WhatsApp Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-gray-300 rounded-xl text-[#1E1E1E] focus:outline-none focus:ring-2 focus:ring-[#1E1E1E]"
              />
              <textarea
                rows={3}
                required
                placeholder="How can we assist your stay in Lusaka?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-gray-300 rounded-xl text-[#1E1E1E] focus:outline-none focus:ring-2 focus:ring-[#1E1E1E]"
              />
              <button
                type="submit"
                className="w-full bg-[#1E1E1E] hover:bg-black text-white text-xs font-extrabold py-3 rounded-full transition-all shadow-md cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

