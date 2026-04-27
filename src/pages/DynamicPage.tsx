import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Markdown from 'react-markdown';
import { getPages } from '../services/store';
import { Page } from '../types';
import { FileText, Clock } from 'lucide-react';

const DynamicPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [page, setPage] = useState<Page | null>(null);

  useEffect(() => {
    const pages = getPages();
    const found = pages.find(p => p.slug === slug && p.status === 'published');
    if (found) {
      setPage(found);
    } else {
      // Check legacy/system slugs
      if (slug === 'terms' || slug === 'privacy' || slug === 'license') {
          // This would ideally serve a default, but for now we expect CMS pages
      }
    }
  }, [slug]);

  if (!page) {
    return (
      <div className="min-h-screen pt-40 px-6 text-center">
         <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-4">Node <span className="neon-text">Not Found</span></h1>
         <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">The requested infrastructure node is offline or terminated.</p>
         <button onClick={() => navigate('/')} className="mt-10 px-8 py-4 bg-white/5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-white/10 transition-all border border-white/5">
            Return to Matrix
         </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-40 pb-20 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="glass p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
             <FileText size={160} />
          </div>

          <div className="flex items-center gap-4 mb-10 text-blue-500 font-black uppercase tracking-[0.2em] text-[10px]">
             <div className="w-1 h-1 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
             Dynamic Infrastructure Node
          </div>

          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-10 leading-none">
            {page.title.split(' ')[0]} <span className="neon-text">{page.title.split(' ').slice(1).join(' ')}</span>
          </h1>

          <div className="flex items-center gap-6 mb-12 text-[10px] font-black uppercase tracking-widest text-slate-500 pb-8 border-b border-white/5">
             <div className="flex items-center gap-2">
                <Clock size={12} className="text-slate-700" />
                Updated {new Date(page.updatedAt).toLocaleDateString()}
             </div>
             <div className="flex items-center gap-2">
                <FileText size={12} className="text-slate-700" />
                Protocol {page.slug.toUpperCase()}
             </div>
          </div>

          <div className="markdown-body prose prose-invert max-w-none prose-headings:font-black prose-headings:italic prose-headings:uppercase prose-headings:tracking-tighter prose-p:text-slate-400 prose-p:leading-relaxed">
             <Markdown>{page.content}</Markdown>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DynamicPage;
