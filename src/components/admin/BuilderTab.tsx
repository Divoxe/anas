import React, { useState } from 'react';
import { Save, RefreshCcw, Palette, Layout, MousePointer2, Timer, Eye, MessageSquare, Check, Trash2, Plus, ArrowUpRight, Globe, Share2, Shield, Bell, Star } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { saveSettings } from '../../services/store';

const BuilderTab = () => {
  const { settings, refreshSettings } = useTheme();
  const [form, setForm] = useState(settings);
  const [activeSubTab, setActiveSubTab] = useState('branding');

  const handleSave = () => {
    saveSettings(form);
    refreshSettings();
    alert('Settings protocols updated.');
  };

  const menuItems = [
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'modules', label: 'Modules', icon: Layout },
    { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
    { id: 'seo', label: 'SEO', icon: Globe },
    { id: 'socials', label: 'Socials', icon: Share2 },
    { id: 'legal', label: 'Legal', icon: Shield },
    { id: 'notifications', label: 'Alerts', icon: Bell },
  ];

  const cn = (...args: any[]) => args.filter(Boolean).join(' ');

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black mb-1 italic uppercase tracking-tighter">Site <span className="neon-text">Constructor</span></h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Real-time infrastructure configuration</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black transition-all shadow-2xl shadow-blue-500/30 text-xs uppercase tracking-widest"
        >
          <Save size={18} /> SAVE PROTOCOLS
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sub Nav */}
        <div className="w-full md:w-48 flex-shrink-0">
          <div className="glass p-2 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSubTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-left",
                  activeSubTab === item.id ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon size={14} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-grow">
          <div className="glass p-10 min-h-[500px]">
            {activeSubTab === 'branding' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Site Identity</label>
                    <input 
                      type="text" 
                      value={form.siteName}
                      onChange={(e) => setForm({...form, siteName: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Tagline Signal</label>
                    <input 
                      type="text" 
                      value={form.tagline}
                      onChange={(e) => setForm({...form, tagline: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Primary Color Scheme</label>
                    <div className="flex items-center gap-4">
                       <input 
                         type="color" 
                         value={form.primaryColor}
                         onChange={(e) => setForm({...form, primaryColor: e.target.value})}
                         className="w-16 h-16 rounded-2xl bg-transparent border-none cursor-pointer overflow-hidden p-0"
                       />
                       <input 
                         type="text" 
                         value={form.primaryColor}
                         onChange={(e) => setForm({...form, primaryColor: e.target.value})}
                         className="flex-grow bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-mono text-sm"
                       />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Secondary Accent Hue</label>
                    <div className="flex items-center gap-4">
                       <input 
                         type="color" 
                         value={form.secondaryColor}
                         onChange={(e) => setForm({...form, secondaryColor: e.target.value})}
                         className="w-16 h-16 rounded-2xl bg-transparent border-none cursor-pointer overflow-hidden p-0"
                       />
                       <input 
                         type="text" 
                         value={form.secondaryColor}
                         onChange={(e) => setForm({...form, secondaryColor: e.target.value})}
                         className="flex-grow bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-mono text-sm"
                       />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSubTab === 'modules' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                {[
                  { id: 'enableCustomCursor', label: 'Neon Glow Cursor', icon: MousePointer2, desc: 'Advanced cursor interactions' },
                  { id: 'enableUrgencyBar', label: 'Urgency Flash Bar', icon: Timer, desc: 'Top-level limited offer signals' },
                  { id: 'enableTestimonials', label: 'Social Proof Grid', icon: Star, desc: 'Display customer feedback' },
                  { id: 'enableFaq', label: 'FAQ Matrix', icon: RefreshCcw, desc: 'Automated knowledge protocol' },
                ].map((toggle) => (
                  <button
                    key={toggle.id}
                    onClick={() => setForm({...form, [toggle.id]: !form[toggle.id as keyof typeof form]})}
                    className={cn(
                      "w-full flex items-center justify-between p-6 rounded-2xl border transition-all group text-left",
                      form[toggle.id as keyof typeof form] ? "bg-blue-600/10 border-blue-500/30" : "bg-white/5 border-white/10 hover:border-white/20"
                    )}
                  >
                    <div className="flex items-center gap-5">
                      <div className={cn("p-3 rounded-xl transition-colors", form[toggle.id as keyof typeof form] ? "bg-blue-600 text-white" : "bg-white/5 text-slate-500")}>
                        <toggle.icon size={20} />
                      </div>
                      <div>
                         <div className="text-xs font-black uppercase tracking-widest">{toggle.label}</div>
                         <div className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-tighter">{toggle.desc}</div>
                      </div>
                    </div>
                    <div className={cn(
                      "w-12 h-6 rounded-full relative transition-all",
                      form[toggle.id as keyof typeof form] ? "bg-blue-600" : "bg-slate-700"
                    )}>
                      <div className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                        form[toggle.id as keyof typeof form] ? "left-7" : "left-1"
                      )} />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {activeSubTab === 'whatsapp' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 text-left">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">WhatsApp Endpoint Number</label>
                   <input 
                     type="text" 
                     value={form.whatsappNumber}
                     onChange={(e) => setForm({...form, whatsappNumber: e.target.value})}
                     placeholder="e.g. 1234567890"
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Message Transmission Template</label>
                   <textarea 
                     value={form.whatsappTemplate}
                     onChange={(e) => setForm({...form, whatsappTemplate: e.target.value})}
                     rows={6}
                     placeholder="Use [PRODUCT_NAME] for dynamic asset insertion"
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold resize-none"
                   />
                </div>
              </div>
            )}

            {activeSubTab === 'seo' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 text-left">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Meta Title Strategy</label>
                   <input 
                     type="text" 
                     value={form.seoTitle}
                     onChange={(e) => setForm({...form, seoTitle: e.target.value})}
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Meta Description Intel</label>
                   <textarea 
                     value={form.seoDescription}
                     onChange={(e) => setForm({...form, seoDescription: e.target.value})}
                     rows={4}
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold resize-none"
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Search Array Keywords</label>
                   <input 
                     type="text" 
                     value={form.seoKeywords}
                     onChange={(e) => setForm({...form, seoKeywords: e.target.value})}
                     placeholder="comma separated values"
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                   />
                </div>
              </div>
            )}

            {activeSubTab === 'socials' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 text-left">
                {[
                  { id: 'instagram', label: 'Instagram Logic' },
                  { id: 'twitter', label: 'Twitter Protocol' },
                  { id: 'linkedin', label: 'LinkedIn Link' },
                  { id: 'github', label: 'GitHub Repository' },
                ].map((social) => (
                  <div key={social.id} className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">{social.label}</label>
                    <input 
                      type="text" 
                      value={form.socialLinks[social.id as keyof typeof form.socialLinks] || ''}
                      onChange={(e) => setForm({
                        ...form, 
                        socialLinks: { ...form.socialLinks, [social.id]: e.target.value }
                      })}
                      placeholder="HTTPS link"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeSubTab === 'legal' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 text-left">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Terms of Grid Service (Markdown)</label>
                   <textarea 
                     value={form.legal.terms}
                     onChange={(e) => setForm({...form, legal: { ...form.legal, terms: e.target.value }})}
                     rows={8}
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-mono text-xs"
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Privacy Protocol Policy (Markdown)</label>
                   <textarea 
                     value={form.legal.privacy}
                     onChange={(e) => setForm({...form, legal: { ...form.legal, privacy: e.target.value }})}
                     rows={8}
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-mono text-xs"
                   />
                </div>
              </div>
            )}

            {activeSubTab === 'notifications' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 text-left">
                 <button
                    onClick={() => setForm({...form, enableNotifications: !form.enableNotifications})}
                    className={cn(
                      "w-full flex items-center justify-between p-6 rounded-2xl border transition-all group",
                      form.enableNotifications ? "bg-blue-600/10 border-blue-500/30" : "bg-white/5 border-white/10 hover:border-white/20"
                    )}
                  >
                    <div className="flex items-center gap-5">
                      <div className={cn("p-3 rounded-xl transition-colors", form.enableNotifications ? "bg-blue-600 text-white" : "bg-white/5 text-slate-500")}>
                        <Bell size={20} />
                      </div>
                      <div>
                         <div className="text-xs font-black uppercase tracking-widest">Notification Engine</div>
                         <div className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-tighter">Site-wide alert broadcasting</div>
                      </div>
                    </div>
                    <div className={cn(
                      "w-12 h-6 rounded-full relative transition-all",
                      form.enableNotifications ? "bg-blue-600" : "bg-slate-700"
                    )}>
                      <div className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                        form.enableNotifications ? "left-7" : "left-1"
                      )} />
                    </div>
                  </button>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Signal Message</label>
                     <input 
                       type="text" 
                       value={form.notificationMessage}
                       onChange={(e) => setForm({...form, notificationMessage: e.target.value})}
                       className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                     />
                  </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuilderTab;
