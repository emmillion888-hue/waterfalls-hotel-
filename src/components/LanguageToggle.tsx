import React from 'react';
import { Language } from '../types';

interface LanguageToggleProps {
  currentLang: Language;
  onToggle: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ currentLang, onToggle }) => {
  return (
    <div className="inline-flex items-center bg-[#25282E] rounded-full p-0.5 sm:p-1 text-xs font-bold shrink-0">
      <button
        type="button"
        onClick={() => onToggle('en')}
        className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer leading-none ${
          currentLang === 'en'
            ? 'bg-white text-[#18181B]'
            : 'text-gray-300 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onToggle('ny')}
        className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer leading-none ${
          currentLang === 'ny'
            ? 'bg-[#EE2B47] text-white'
            : 'text-gray-300 hover:text-white'
        }`}
      >
        NY
      </button>
    </div>
  );
};

