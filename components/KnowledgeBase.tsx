
import React, { useState } from 'react';
import { Search, ChevronRight, Book, Filter } from 'lucide-react';
import { KB_ARTICLES } from '../constants';

const KnowledgeBase: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredArticles = KB_ARTICLES.filter(a => 
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Knowledge Base</h2>
          <p className="text-slate-500">Find answers to common questions and technical documentation.</p>
        </div>
        <div className="relative flex items-center">
          <Search className="absolute left-4 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search documentation..."
            className="pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl w-full md:w-80 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-100 flex flex-col justify-between">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
            <Book size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold">Getting Started</h3>
            <p className="text-indigo-100 text-sm mb-4">New to Nexus? Learn the basics of our ecosystem.</p>
            <button className="text-xs font-bold uppercase tracking-wider flex items-center gap-1 hover:gap-2 transition-all">
              Read More <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all group">
          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
            <Filter size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">Hardware Guides</h3>
            <p className="text-slate-500 text-sm mb-4">Specific manuals and specs for watches, laptops and more.</p>
            <button className="text-xs font-bold uppercase text-indigo-600 tracking-wider flex items-center gap-1 hover:gap-2 transition-all">
              Browse Category <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all group">
          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
            <Search size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">Troubleshooting</h3>
            <p className="text-slate-500 text-sm mb-4">Step-by-step solutions to common technical hiccups.</p>
            <button className="text-xs font-bold uppercase text-indigo-600 tracking-wider flex items-center gap-1 hover:gap-2 transition-all">
              View Solutions <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Recent Articles</h3>
          <span className="text-xs text-slate-400">{filteredArticles.length} articles found</span>
        </div>
        <div className="divide-y divide-slate-100">
          {filteredArticles.map(article => (
            <div key={article.id} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                <div>
                  <h4 className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{article.title}</h4>
                  <p className="text-sm text-slate-500">{article.category}</p>
                </div>
              </div>
              <ChevronRight className="text-slate-300 group-hover:text-indigo-600 transition-colors" size={20} />
            </div>
          ))}
          {filteredArticles.length === 0 && (
            <div className="p-12 text-center text-slate-500">
              No articles match your search criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;
