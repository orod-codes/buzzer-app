
import React from 'react';

export const Navbar: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
            <i className="fa-solid fa-bolt text-gray-900 text-xl"></i>
          </div>
          <span className="text-2xl font-black tracking-tight text-gray-900">
            Buzzer
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={() => scrollTo('explore')}
            className="text-sm font-bold text-gray-600 hover:text-yellow-500 transition-colors"
          >
            Explore
          </button>
          <button 
            onClick={() => scrollTo('create')}
            className="bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-gray-200"
          >
            Start a Buzz
          </button>
        </div>
      </div>
    </nav>
  );
};
