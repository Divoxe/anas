import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Shield, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import ReactMarkdown from 'react-markdown';

const Legal = () => {
  const { type } = useParams<{ type: string }>();
  const { settings } = useTheme();

  if (type !== 'terms' && type !== 'privacy') {
    return <Navigate to="/" />;
  }

  const content = type === 'terms' ? settings.legal.terms : settings.legal.privacy;
  const title = type === 'terms' ? 'Terms of Service' : 'Privacy Policy';

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-12 font-black text-xs uppercase tracking-widest"
        >
          <ArrowLeft size={16} /> Return to Infrastructure
        </Link>

        <div className="glass p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Shield size={200} />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
               <div 
                 className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                 style={{ backgroundImage: `linear-gradient(to bottom right, ${settings.primaryColor}, ${settings.secondaryColor})` }}
               >
                 <Zap className="text-white w-6 h-6" fill="currentColor" />
               </div>
               <div>
                  <h1 className="text-4xl font-black italic uppercase tracking-tighter">{title}</h1>
                  <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mt-1">Leko Premium Infrastructure Protocol</p>
               </div>
            </div>

            <div className="prose prose-invert max-w-none">
               <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
           <p className="text-slate-700 font-black text-[10px] uppercase tracking-widest">
             Version 1.0.4 {String.fromCharCode(183)} Last Updated April 2026 {String.fromCharCode(183)} Crypto-Signed
           </p>
        </div>
      </div>
    </div>
  );
};

export default Legal;
