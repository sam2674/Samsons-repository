
import React from 'react';
import { SIDEBAR_ITEMS } from '../constants';
import { AppView } from '../types';
import { LogOut, CheckCircle, ShieldCheck } from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  return (
    <aside className="w-72 h-full bg-white border-r border-slate-200 flex flex-col transition-all duration-300 z-[60]">
      <div className="p-8 flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-200 transform rotate-3 hover:rotate-0 transition-transform cursor-pointer">
          <span className="font-black text-2xl tracking-tighter">S</span>
        </div>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight leading-none">
            Samson
          </h1>
          <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mt-1">Support Engine</p>
        </div>
      </div>

      <nav className="flex-1 px-6 py-4 space-y-2">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-4">Navigation</p>
        {SIDEBAR_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${
              currentView === item.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold'
                : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
            }`}
          >
            <div className={`transition-transform duration-300 group-hover:scale-110 ${currentView === item.id ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'}`}>
              {item.icon}
            </div>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 mt-auto">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-5 mb-6 shadow-xl shadow-slate-200">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Environment</p>
            <ShieldCheck size={14} className="text-indigo-400" />
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping absolute inset-0 opacity-50"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500 relative"></div>
            </div>
            <span className="text-sm font-bold text-white">Production V1.0</span>
          </div>
        </div>
        
        <button className="w-full flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-rose-600 transition-all hover:bg-rose-50 rounded-2xl font-bold text-sm">
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
