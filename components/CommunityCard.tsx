
import React from 'react';
import { GeneratedSuggestion } from '../types';

interface CommunityCardProps {
  suggestion: GeneratedSuggestion;
  index: number;
}

export const CommunityCard: React.FC<CommunityCardProps> = ({ suggestion, index }) => {
  return (
    <div className="group bg-white rounded-3xl border border-gray-100 p-6 hover:shadow-2xl hover:shadow-yellow-400/5 transition-all duration-300 flex flex-col items-start text-left h-full">
      <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center text-xl shadow-inner bg-yellow-50 text-yellow-600`}>
         <i className={`fa-solid ${getIcon(suggestion.category)}`}></i>
      </div>
      
      <div className="mb-2 inline-block px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest bg-gray-100 text-gray-500">
        {suggestion.category}
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors">
        {suggestion.name}
      </h3>
      
      <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
        {suggestion.description}
      </p>
      
      <button className="w-full py-3 px-4 bg-gray-50 text-gray-900 font-bold rounded-xl group-hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2">
        Join the Buzz
        <i className="fa-solid fa-arrow-right text-xs"></i>
      </button>
    </div>
  );
};

function getIcon(category: string): string {
  const cat = category.toLowerCase();
  if (cat.includes('game') || cat.includes('play')) return 'fa-gamepad';
  if (cat.includes('art') || cat.includes('paint')) return 'fa-palette';
  if (cat.includes('tech') || cat.includes('code')) return 'fa-code';
  if (cat.includes('food') || cat.includes('cook')) return 'fa-utensils';
  if (cat.includes('music')) return 'fa-music';
  if (cat.includes('sport')) return 'fa-basketball';
  return 'fa-bolt';
}
