import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../types';

interface LanguageToggleProps {
  currentLang: Language;
  onToggle: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ currentLang, onToggle }) => {
  return (
    <div className="inline-flex items-center bg-[#1E1E1E]/90 backdrop-blur-md border border-gray-800 rounded-full p-0.5 xs:p-1 shadow-md text-xs font-medium text-white shrink-0">
      <div className="hidden xs:flex items-center space-x-1 px-1.5 text-[#EE2B47]">
        <Globe className="w-3 h-3 xs:w-3.5 xs:h-3.5" />
      </div>
      <button
        onClick={() => onToggle('en')}
        className={`px-1.5 xs:px-2.5 py-0.5 xs:py-1 rounded-full text-[10px] xs:text-[11px] font-bold transition-all cursor-pointer ${
          currentLang === 'en'
            ? 'bg-white text-[#1E1E1E] shadow-sm font-extrabold'
            : 'text-gray-300 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => onToggle('ny')}
        className={`px-1.5 xs:px-2.5 py-0.5 xs:py-1 rounded-full text-[10px] xs:text-[11px] font-bold transition-all cursor-pointer ${
          currentLang === 'ny'
            ? 'bg-[#EE2B47] text-white shadow-sm font-extrabold'
            : 'text-gray-300 hover:text-white'
        }`}
      >
        NY
      </button>
    </div>
  );
};

