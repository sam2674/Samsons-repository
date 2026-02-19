
import React from 'react';
import { 
  TrendingUp, 
  MessageSquare, 
  Clock, 
  Users, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { AppView } from '../types';

interface DashboardProps {
  setView: (view: AppView) => void;
}

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, color: string }> = ({ icon, label, value, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Welcome, Samson</h2>
        <p className="text-slate-500">Your Samson Support Portal is ready to handle inquiries.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<TrendingUp size={24} />} label="Customer Satisfaction" value="99%" color="bg-emerald-50 text-emerald-600" />
        <StatCard icon={<MessageSquare size={24} />} label="Inquiries Today" value="12" color="bg-indigo-50 text-indigo-600" />
        <StatCard icon={<Clock size={24} />} label="Response Rate" value="98.5%" color="bg-amber-50 text-amber-600" />
        <StatCard icon={<Users size={24} />} label="Active Users" value="24" color="bg-violet-50 text-violet-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-8 flex flex-col justify-between overflow-hidden relative group">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-50 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
          
          <div className="relative z-10">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white mb-6">
              <Zap size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-4 max-w-sm leading-tight">
              AI Support Dashboard is officially yours.
            </h3>
            <p className="text-slate-500 max-w-md mb-8">
              Your personal Samson AI is greeting visitors and resolving common issues automatically using the latest Gemini models.
            </p>
          </div>

          <div className="relative z-10 flex gap-4">
            <button 
              onClick={() => setView(AppView.CHAT)}
              className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              Go to Smart Chat <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-6">
          <div className="w-20 h-20 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center animate-pulse">
            <div className="w-12 h-12 bg-indigo-500/20 border border-indigo-500/40 rounded-full flex items-center justify-center">
               <div className="w-4 h-4 bg-indigo-500 rounded-full"></div>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Live Voice Interface</h3>
            <p className="text-slate-400 text-sm">Customers can now speak to the Samson Support double.</p>
          </div>
          <button 
            onClick={() => setView(AppView.LIVE_VOICE)}
            className="w-full py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-100 transition-all shadow-xl shadow-slate-950"
          >
            Start Voice Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
