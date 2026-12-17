import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';

const BlockBoomMark = () => (
  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-[#ffc928] bg-[#0a2a8f] shadow-[0_10px_30px_rgba(11,70,216,0.24)]">
    <img src="/games/block-boom/icon.png" alt="Smash Festival" className="h-full w-full object-cover" />
  </div>
);

const BlockBoomLanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full border border-[#cfe0ff] bg-[#e8f1ff] p-1">
      <button
        type="button"
        onClick={() => setLanguage('tr')}
        className={`px-2.5 py-1 text-[10px] font-semibold rounded-full transition-colors ${
          language === 'tr' ? 'bg-[#0a2a8f] text-white' : 'text-[#44557f] hover:text-[#0a2a8f]'
        }`}
      >
        TR
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-2.5 py-1 text-[10px] font-semibold rounded-full transition-colors ${
          language === 'en' ? 'bg-[#0a2a8f] text-white' : 'text-[#44557f] hover:text-[#0a2a8f]'
        }`}
      >
        EN
      </button>
    </div>
  );
};

const BlockBoomNav = ({ active }) => {
  const { language } = useLanguage();
  const isTR = language === 'tr';

  const navLabels = {
    privacy: isTR ? 'Gizlilik' : 'Privacy',
    terms: isTR ? 'Koşullar' : 'Terms',
    tryApp: isTR ? 'Oyunu Aç' : 'Play the Game',
  };

  const navLinkClass = page =>
    `text-xs sm:text-sm transition-colors ${
      active === page ? 'text-[#0b5cff]' : 'text-[#44557f] hover:text-[#0a2a8f]'
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/92 backdrop-blur-md border-b border-[#cfe0ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
          <BlockBoomMark />
          <div className="leading-tight">
            <span className="block font-bold text-base sm:text-lg text-[#0a2a8f]">Smash Festival</span>
            <span className="hidden sm:block text-[11px] text-[#44557f] font-semibold">Official Game Page</span>
          </div>
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-5">
          <BlockBoomLanguageSwitcher />
          <Link
            to="/block-boom/privacy"
            className={navLinkClass('privacy')}
          >
            {navLabels.privacy}
          </Link>
          <Link
            to="/block-boom/terms"
            className={navLinkClass('terms')}
          >
            {navLabels.terms}
          </Link>
          <Link
            to="/block-boom"
            className="px-3 sm:px-5 py-1.5 sm:py-2 bg-[#0b5cff] hover:bg-[#0a46c4] text-white text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shadow-[0_10px_24px_rgba(11,92,255,0.22)]"
          >
            {navLabels.tryApp}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default BlockBoomNav;
