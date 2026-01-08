
import React from 'react';

export const Hero: React.FC = () => {
  const DOWNLOAD_URL = 'https://app.buzzerfan.com/referral-invite/rs17f41c03c7524d26a0596c3b16a532ca';
  const TELEGRAM_URL = 'https://t.me/buzzer_c0mmunity';
  const REFERRAL_CODE = '25415hddi';

  return (
    <div className="relative overflow-hidden bg-white pt-20 pb-24 lg:pt-32 lg:pb-40">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[700px] bg-yellow-100/40 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-black uppercase tracking-widest mb-10 shadow-sm">
          <i className="fa-solid fa-sparkles text-yellow-500 animate-pulse"></i>
          Community First Platform
        </div>
        
        <h1 className="text-6xl sm:text-8xl font-black text-gray-900 mb-8 tracking-tight leading-[0.9]">
          The Pulse of Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500">Community.</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-12 leading-relaxed font-medium">
          Connect, create, and celebrate. Buzzer is the all-in-one hub for niche communities to find their tribe and spark meaningful action.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-10 py-5 bg-yellow-400 text-gray-900 font-black rounded-2xl shadow-2xl shadow-yellow-400/30 hover:bg-yellow-500 hover:scale-105 active:scale-95 transition-all text-xl flex items-center justify-center gap-3"
          >
            <i className="fa-solid fa-download"></i>
            Download the App
          </a>
          
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-10 py-5 bg-gray-900 text-white font-black rounded-2xl shadow-2xl shadow-gray-900/10 hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all text-xl flex items-center justify-center gap-3 border-2 border-transparent hover:border-yellow-400"
          >
            <i className="fa-brands fa-telegram"></i>
            Join our Community on Telegram
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center">
          <div className="inline-flex items-center gap-4 px-8 py-5 rounded-3xl bg-gray-50 border-2 border-gray-200 text-gray-800 shadow-lg shadow-gray-200/40">
            <span className="text-sm font-black uppercase tracking-widest text-gray-500">Referral code</span>
            <span className="font-black text-3xl sm:text-4xl tracking-wider text-gray-900">{REFERRAL_CODE}</span>
          </div>
        </div>
        
        <div className="mt-24 flex flex-wrap justify-center gap-8 md:gap-16 opacity-30">
          <div className="flex items-center gap-3 text-2xl font-black"><i className="fa-solid fa-gamepad"></i> GAMING</div>
          <div className="flex items-center gap-3 text-2xl font-black"><i className="fa-solid fa-palette"></i> ART</div>
          <div className="flex items-center gap-3 text-2xl font-black"><i className="fa-solid fa-microchip"></i> TECH</div>
          <div className="flex items-center gap-3 text-2xl font-black"><i className="fa-solid fa-music"></i> MUSIC</div>
        </div>
      </div>
    </div>
  );
};
