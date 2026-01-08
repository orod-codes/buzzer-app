
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CommunityCard } from './components/CommunityCard';
import { GeneratedSuggestion } from './types';
import { getCommunitySuggestions, refineCommunityIdea } from './services/geminiService';

const App: React.FC = () => {
  const [suggestions, setSuggestions] = useState<GeneratedSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [newCommunityName, setNewCommunityName] = useState('');
  const [refinedIdea, setRefinedIdea] = useState('');
  const [refining, setRefining] = useState(false);

  const fetchSuggestions = async (interest?: string) => {
    setLoading(true);
    const results = await getCommunitySuggestions(interest);
    setSuggestions(results);
    setLoading(false);
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchSuggestions(searchQuery);
  };

  const handleCreateRefinement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommunityName) return;
    setRefining(true);
    const detail = await refineCommunityIdea(newCommunityName);
    setRefinedIdea(detail);
    setRefining(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-yellow-200">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />

        {/* Explore Section */}
        <section id="explore" className="bg-gray-50 py-24 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="mb-16 text-center">
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">Discover Your Tribe</h2>
              <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Explore communities already buzzing on our platform or find new AI-generated niches.</p>
              
              <form onSubmit={handleSearch} className="max-w-xl mx-auto relative group">
                <input 
                  type="text"
                  placeholder="What's your passion? (e.g. Vintage synths)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-4 py-5 rounded-[2rem] border-none ring-2 ring-gray-200 focus:ring-4 focus:ring-yellow-400 outline-none transition-all shadow-xl shadow-gray-200/50 text-lg"
                />
                <i className="fa-solid fa-search absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-xl group-focus-within:text-yellow-500 transition-colors"></i>
                <button 
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-6 py-3 rounded-2xl text-sm font-bold hover:bg-yellow-400 hover:text-gray-900 transition-all active:scale-95"
                >
                  Explore
                </button>
              </form>
            </header>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-6">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-yellow-100 rounded-full"></div>
                  <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                </div>
                <p className="font-black text-gray-400 tracking-widest uppercase text-sm animate-pulse">Finding the buzz...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
                {suggestions.map((s, idx) => (
                  <CommunityCard key={idx} suggestion={s} index={idx} />
                ))}
              </div>
            )}
            
            <div className="mt-20 text-center">
              <button 
                onClick={() => fetchSuggestions()}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 font-black rounded-2xl border-2 border-gray-100 hover:border-yellow-400 hover:shadow-xl transition-all"
              >
                <i className="fa-solid fa-wand-magic-sparkles text-yellow-500 group-hover:rotate-12 transition-transform"></i>
                Generate More Ideas
              </button>
            </div>
          </div>
        </section>

        {/* Create Section */}
        <section id="create" className="py-24 sm:py-32 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="relative p-1 bg-gradient-to-br from-yellow-300 via-orange-400 to-yellow-500 rounded-[3rem] shadow-2xl">
              <div className="bg-white rounded-[2.8rem] p-10 sm:p-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <i className="fa-solid fa-bolt text-[12rem]"></i>
                </div>
                
                <div className="relative">
                  <div className="w-20 h-20 bg-gray-900 rounded-3xl flex items-center justify-center text-3xl text-yellow-400 mb-10 shadow-xl shadow-gray-200">
                    <i className="fa-solid fa-fire-flame-curved"></i>
                  </div>
                  
                  <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6 tracking-tight">Launch Your Legacy</h2>
                  <p className="text-gray-500 text-xl mb-12 max-w-lg leading-relaxed font-medium">Have a community in mind? Let Buzzer's AI help you craft the perfect mission and rules to get started.</p>
                  
                  <form onSubmit={handleCreateRefinement} className="space-y-8">
                    <div className="group">
                      <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Your Community Vision</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 'The Modern Stoic' or 'Urban Hikers NYC'"
                        className="w-full px-8 py-5 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-yellow-400 focus:bg-white transition-all outline-none text-lg font-bold placeholder:font-normal placeholder:text-gray-300 shadow-inner"
                        value={newCommunityName}
                        onChange={(e) => setNewCommunityName(e.target.value)}
                      />
                    </div>
                    
                    <button 
                      disabled={refining}
                      className="w-full py-5 bg-gray-900 text-white font-black rounded-2xl hover:bg-gray-800 transition-all text-xl flex items-center justify-center gap-4 disabled:opacity-50 shadow-2xl shadow-gray-900/20 active:scale-[0.98]"
                    >
                      {refining ? (
                        <>
                          <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                          Architecting the Buzz...
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-wand-sparkles"></i>
                          Generate Blueprint
                        </>
                      )}
                    </button>
                  </form>

                  {refinedIdea && (
                    <div className="mt-12 p-10 bg-gray-900 text-white rounded-[2.5rem] shadow-2xl border-4 border-yellow-400 animate-in slide-in-from-bottom-8 duration-700">
                      <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-black flex items-center gap-3">
                          <span className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-gray-900">
                            <i className="fa-solid fa-file-signature text-sm"></i>
                          </span>
                          The Roadmap
                        </h3>
                        <div className="px-4 py-1.5 rounded-full bg-yellow-400/10 text-yellow-400 text-[10px] font-black uppercase tracking-widest border border-yellow-400/20">
                          AI Strategy
                        </div>
                      </div>
                      
                      <div className="prose prose-invert max-w-none text-gray-300 whitespace-pre-wrap leading-relaxed font-medium">
                        {refinedIdea}
                      </div>
                      
                      <button className="mt-10 w-full py-5 bg-yellow-400 text-gray-900 font-black rounded-2xl hover:bg-white transition-all text-lg shadow-xl shadow-yellow-400/10 active:scale-95">
                        Confirm & Go Live
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 border-t border-gray-100 pt-24 pb-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 pb-16 border-b border-gray-200 mb-12">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-400/20">
                  <i className="fa-solid fa-bolt text-gray-900 text-xl"></i>
                </div>
                <span className="text-3xl font-black text-gray-900 tracking-tighter uppercase">Buzzer</span>
              </div>
              <p className="text-gray-400 max-w-sm font-medium leading-relaxed">
                Empowering humans to build the digital spaces they actually want to live in.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-24">
              <div className="space-y-4">
                <h4 className="font-black text-gray-900 text-xs uppercase tracking-widest">Platform</h4>
                <ul className="space-y-3 text-sm font-bold text-gray-400">
                  <li><a href="#" className="hover:text-yellow-500 transition-colors">Explore</a></li>
                  <li><a href="#" className="hover:text-yellow-500 transition-colors">Create</a></li>
                  <li><a href="#" className="hover:text-yellow-500 transition-colors">Safety</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-black text-gray-900 text-xs uppercase tracking-widest">Company</h4>
                <ul className="space-y-3 text-sm font-bold text-gray-400">
                  <li><a href="#" className="hover:text-yellow-500 transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-yellow-500 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-yellow-500 transition-colors">Jobs</a></li>
                </ul>
              </div>
              <div className="space-y-4 col-span-2 sm:col-span-1">
                <h4 className="font-black text-gray-900 text-xs uppercase tracking-widest">Connect</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-yellow-400 hover:text-gray-900 transition-all"><i className="fa-brands fa-twitter"></i></a>
                  <a href="#" className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-yellow-400 hover:text-gray-900 transition-all"><i className="fa-brands fa-discord"></i></a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-black text-gray-400 uppercase tracking-widest">
            <p>© 2024 Buzzer Labs Inc.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-gray-900">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
