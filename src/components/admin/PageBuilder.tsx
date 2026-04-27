import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, FileText, Globe, Layout, Save, Eye, EyeOff, GripVertical } from 'lucide-react';
import { Page } from '../../types';
import { getPages, savePages, addLog } from '../../services/store';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

const PageBuilder = () => {
  const { user } = useAuth();
  const [pages, setPages] = useState<Page[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<Partial<Page> | null>(null);

  useEffect(() => {
    setPages(getPages());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form || !user) return;

    let updated: Page[];
    const action = form.id ? 'Updated Page' : 'Created Page';
    
    if (form.id) {
      updated = pages.map(p => p.id === form.id ? { ...p, ...form, updatedAt: Date.now() } : p) as Page[];
    } else {
      const newPage: Page = {
        ...form as Page,
        id: Math.random().toString(36).substr(2, 9),
        updatedAt: Date.now(),
        order: pages.length + 1
      };
      updated = [...pages, newPage];
    }

    setPages(updated);
    savePages(updated);
    setIsEditing(false);
    setForm(null);

    addLog({
      userId: user.id,
      userName: user.name,
      action,
      details: `${action}: ${form.title}`
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this infrastructure node? Permanent data loss will occur.')) {
      const deletedPage = pages.find(p => p.id === id);
      const updated = pages.filter(p => p.id !== id);
      setPages(updated);
      savePages(updated);
      
      if (user && deletedPage) {
        addLog({
          userId: user.id,
          userName: user.name,
          action: 'Deleted Page',
          details: `Terminated ${deletedPage.title} page module`
        });
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">Content <span className="neon-text">Architect</span></h2>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">Configure dynamic interface nodes</p>
        </div>
        <button
          onClick={() => {
            setForm({ title: '', slug: '', content: '', status: 'draft', location: 'none' });
            setIsEditing(true);
          }}
          className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 transition-all text-xs uppercase tracking-widest"
        >
          <Plus size={16} /> New Module
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((p) => (
          <div key={p.id} className="glass p-8 group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
              <FileText size={80} />
            </div>

            <div className="flex justify-between items-start mb-6">
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                p.status === 'published' ? "bg-emerald-500/10 text-emerald-500" : "bg-orange-500/10 text-orange-500"
              )}>
                {p.status}
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setForm(p); setIsEditing(true); }} className="p-2 hover:text-blue-500 transition-colors bg-white/5 rounded-lg border border-white/5">
                  <Edit2 size={14} />
                </button>
                <button onClick={() => handleDelete(p.id)} className="p-2 hover:text-red-500 transition-colors bg-white/5 rounded-lg border border-white/5">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <h3 className="text-xl font-black italic uppercase tracking-tighter mb-2">{p.title}</h3>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">/{p.slug}</p>

            <div className="flex items-center gap-6 pt-6 border-t border-white/5">
               <div className="flex items-center gap-2">
                 <Layout size={12} className="text-slate-600" />
                 <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Loc: {p.location}</span>
               </div>
               <div className="flex items-center gap-2">
                 <Globe size={12} className="text-slate-600" />
                 <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Live: {p.status === 'published' ? 'TRUE' : 'FALSE'}</span>
               </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {isEditing && form && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md overflow-hidden">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -30 }}
              className="w-full max-w-4xl glass p-10 h-full max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-10">Module <span className="neon-text">Configuration</span></h3>
              
              <form onSubmit={handleSave} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Identity Headline</label>
                    <input 
                      type="text" 
                      required
                      value={form.title}
                      onChange={(e) => setForm({...form, title: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">URL Extension Slug</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-600 font-bold">/</div>
                      <input 
                        type="text" 
                        required
                        value={form.slug}
                        onChange={(e) => setForm({...form, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-10 pr-6 focus:outline-none focus:border-blue-500 font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Visibility Status</label>
                    <select 
                      value={form.status}
                      onChange={(e) => setForm({...form, status: e.target.value as 'published' | 'draft'})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold uppercase text-[10px] tracking-widest"
                    >
                      <option value="draft" className="bg-slate-900">Draft (Private)</option>
                      <option value="published" className="bg-slate-900">Published (Global)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">System Placement</label>
                    <select 
                      value={form.location}
                      onChange={(e) => setForm({...form, location: e.target.value as Page['location']})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold uppercase text-[10px] tracking-widest"
                    >
                      <option value="none" className="bg-slate-900">Internal Link Only</option>
                      <option value="header" className="bg-slate-900">Header Navigation</option>
                      <option value="footer" className="bg-slate-900">Footer Infrastructure</option>
                      <option value="both" className="bg-slate-900">Both Areas</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Module Payload (Markdown Supported)</label>
                  <textarea 
                    required
                    rows={12}
                    value={form.content}
                    onChange={(e) => setForm({...form, content: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-6 focus:outline-none focus:border-blue-500 font-bold resize-none font-mono text-sm"
                  />
                </div>

                <div className="flex gap-4 pt-6 pb-12 sticky bottom-0 bg-transparent">
                   <button type="submit" className="flex-grow py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-2xl transition-all uppercase tracking-widest text-xs">
                      Activate Node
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

export default PageBuilder;
