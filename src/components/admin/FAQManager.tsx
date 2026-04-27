import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, HelpCircle, GripVertical, CheckCircle, XCircle, Tag, Save, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ } from '../../types';
import { getFAQs, saveFAQs, addLog } from '../../services/store';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

const FAQManager = () => {
  const { user } = useAuth();
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<Partial<FAQ> | null>(null);

  useEffect(() => {
    setFaqs(getFAQs());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form || !user) return;

    let updated: FAQ[];
    const action = form.id ? 'Updated FAQ' : 'Created FAQ';
    
    if (form.id) {
      updated = faqs.map(f => f.id === form.id ? { ...f, ...form } : f) as FAQ[];
    } else {
      const newFaq: FAQ = {
        ...form as FAQ,
        id: Math.random().toString(36).substr(2, 9),
        order: faqs.length + 1
      };
      updated = [...faqs, newFaq];
    }

    setFaqs(updated);
    saveFAQs(updated);
    setIsEditing(false);
    setForm(null);

    addLog({
      userId: user.id,
      userName: user.name,
      action,
      details: `${action}: ${form.question}`
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Erase this data terminal? Knowledge protocol will be decentralized.')) {
      const deletedFaq = faqs.find(f => f.id === id);
      const updated = faqs.filter(f => f.id !== id);
      setFaqs(updated);
      saveFAQs(updated);
      
      if (user && deletedFaq) {
        addLog({
          userId: user.id,
          userName: user.name,
          action: 'Deleted FAQ',
          details: `Terminated protocol for: ${deletedFaq.question}`
        });
      }
    }
  };

  const reorder = (id: string, direction: 'up' | 'down') => {
    const index = faqs.findIndex(f => f.id === id);
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === faqs.length - 1)) return;
    
    const newFaqs = [...faqs];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newFaqs[index], newFaqs[targetIndex]] = [newFaqs[targetIndex], newFaqs[index]];
    
    setFaqs(newFaqs);
    saveFAQs(newFaqs);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">Knowledge <span className="neon-text">Matrix</span></h2>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">Configure automated inquiry protocols</p>
        </div>
        <button
          onClick={() => {
            setForm({ question: '', answer: '', category: 'General', status: 'active' });
            setIsEditing(true);
          }}
          className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 transition-all text-xs uppercase tracking-widest"
        >
          <Plus size={16} /> New Intel
        </button>
      </div>

      <div className="space-y-4">
        {faqs.map((f, index) => (
          <div key={f.id} className="glass p-6 group flex items-center gap-6">
            <div className="flex flex-col gap-1">
               <button onClick={() => reorder(f.id, 'up')} className="p-1 hover:text-blue-500 transition-colors opacity-30 group-hover:opacity-100 disabled:opacity-0" disabled={index === 0}>
                  <ChevronUp size={16} />
               </button>
               <button onClick={() => reorder(f.id, 'down')} className="p-1 hover:text-blue-500 transition-colors opacity-30 group-hover:opacity-100 disabled:opacity-0" disabled={index === faqs.length - 1}>
                  <ChevronDown size={16} />
               </button>
            </div>

            <div className="flex-grow">
               <div className="flex items-center gap-3 mb-2">
                 <div className={cn(
                    "w-2 h-2 rounded-full",
                    f.status === 'active' ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-red-500 shadow-[0_0_8px_#ef4444]"
                 )} />
                 <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{f.category}</span>
               </div>
               <h4 className="font-black text-sm uppercase tracking-tighter">Q: {f.question}</h4>
            </div>

            <div className="flex gap-2">
                <button onClick={() => { setForm(f); setIsEditing(true); }} className="p-3 hover:text-blue-500 transition-colors bg-white/5 rounded-xl border border-white/5">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => handleDelete(f.id)} className="p-3 hover:text-red-500 transition-colors bg-white/5 rounded-xl border border-white/5">
                  <Trash2 size={16} />
                </button>
              </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {isEditing && form && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -30 }}
              className="w-full max-w-2xl glass p-10"
            >
              <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-10">Intel <span className="neon-text">Configuration</span></h3>
              
              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Inquiry Vector (Question)</label>
                    <input 
                      type="text" 
                      required
                      value={form.question}
                      onChange={(e) => setForm({...form, question: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Category Classification</label>
                        <input 
                          type="text" 
                          required
                          value={form.category}
                          onChange={(e) => setForm({...form, category: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Status Protocol</label>
                        <select 
                          value={form.status}
                          onChange={(e) => setForm({...form, status: e.target.value as 'active' | 'inactive'})}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold uppercase text-[10px] tracking-widest"
                        >
                          <option value="active" className="bg-slate-900">Active</option>
                          <option value="inactive" className="bg-slate-900">Inactive</option>
                        </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Response Payload (Rich Text)</label>
                    <textarea 
                      required
                      rows={6}
                      value={form.answer}
                      onChange={(e) => setForm({...form, answer: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-6 focus:outline-none focus:border-blue-500 font-bold resize-none font-mono text-sm"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                   <button type="submit" className="flex-grow py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-2xl transition-all uppercase tracking-widest text-xs">
                      Synchronize Intel
                   </button>
                   <button type="button" onClick={() => setIsEditing(false)} className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-black rounded-2xl transition-all uppercase tracking-widest text-xs">
                      Abort
                   </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const cn = (...args: any[]) => args.filter(Boolean).join(' ');

export default FAQManager;
