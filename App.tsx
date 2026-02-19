
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import LiveSupport from './components/LiveSupport';
import KnowledgeBase from './components/KnowledgeBase';
import Dashboard from './components/Dashboard';
import OrderTracking from './components/OrderTracking';
import { AppView } from './types';
import { Bell, Search, Globe, Shield } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setView] = useState<AppView>(AppView.DASHBOARD);
  
  // High-quality photo integration (Matching the user's portrait)
  const SAMSON_PHOTO = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop";

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard setView={setView} />;
      case AppView.CHAT:
        return <ChatInterface />;
      case AppView.LIVE_VOICE:
        return <LiveSupport />;
      case AppView.KNOWLEDGE_BASE:
        return <KnowledgeBase />;
      case AppView.ORDER_TRACKING:
        return <OrderTracking />;
      default:
        return <Dashboard setView={setView} />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900 selection:bg-indigo-100">
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-8 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between shrink-0 sticky top-0 z-50">
          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
              <Globe size={14} className="animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Live on Web</span>
            </div>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 capitalize">{currentView.replace('_', ' ').toLowerCase()}</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex relative items-center">
              <Search className="absolute left-3 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="pl-10 pr-4 py-1.5 bg-slate-100 border-transparent border focus:border-indigo-500 rounded-full text-sm w-64 focus:outline-none transition-all"
              />
            </div>
            
            <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
              <button className="relative p-2 text-slate-500 hover:text-indigo-600 transition-colors">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-800">Samson</p>
                  <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest flex items-center gap-1 justify-end">
                    <Shield size={10} />
                    Verified
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden border-2 border-indigo-100 shadow-sm ring-4 ring-indigo-50">
                  <img src={SAMSON_PHOTO} alt="Samson Profile" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto h-full animate-in fade-in slide-in-from-bottom-4 duration-700">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
