import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, Package, Layers, MessageSquare, Settings, 
  Plus, Search, Edit2, Trash2, CheckCircle2, XCircle, 
  ChevronRight, TrendingUp, Users, DollarSign, LogOut,
  Zap, Save, X, Palette, Lock, Sliders, Eye, Star,
  FileText, HelpCircle, Activity, Globe, Shield, Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  getProducts, saveProducts, getCategories, saveCategories, 
  getInquiries, clearInquiries, getSettings, getUsers, getPages, getFAQs, getLogs 
} from '../services/store';
import { Product, Category, Inquiry, User, Page, FAQ, ActivityLog } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

// Sub-components
import BuilderTab from '../components/admin/BuilderTab';
import UserManagement from '../components/admin/UserManagement';
import PageBuilder from '../components/admin/PageBuilder';
import FAQManager from '../components/admin/FAQManager';
import LogViewer from '../components/admin/LogViewer';

const Admin = () => {
  const navigate = useNavigate();
  const { user, logout, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [stats, setStats] = useState<any[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    if (user) {
      const prods = getProducts();
      const inqs = getInquiries();
      const cats = getCategories();
      const usrs = getUsers();
      const pgs = getPages();
      const faqs = getFAQs();

      setProducts(prods);
      setCategories(cats);
      setInquiries(inqs.reverse());

      const activeProds = prods.filter(p => p.status === 'active').length;
      const totalClicks = prods.reduce((acc, p) => acc + (p.clicks || 0), 0);
      const whatsappClicks = prods.reduce((acc, p) => acc + (p.whatsappClicks || 0), 0);

      setStats([
        { label: 'Signals', value: inqs.length, icon: MessageSquare, color: 'text-blue-500' },
        { label: 'Personnel', value: usrs.length, icon: Users, color: 'text-purple-500' },
        { label: 'Modules', value: pgs.length, icon: FileText, color: 'text-emerald-500' },
        { label: 'Intel Matrix', value: faqs.length, icon: HelpCircle, color: 'text-orange-500' },
      ]);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const tabs = [
    { id: 'dashboard', label: 'Metrics', icon: BarChart3, roles: ['super_admin', 'manager'] },
    { id: 'products', label: 'Inventory', icon: Package, roles: ['super_admin', 'manager'] },
    { id: 'pages', label: 'Modules', icon: FileText, roles: ['super_admin', 'manager'] },
    { id: 'faq', label: 'Intel', icon: HelpCircle, roles: ['super_admin', 'manager'] },
    { id: 'categories', label: 'Taxonomy', icon: Layers, roles: ['super_admin'] },
    { id: 'builder', label: 'Constructor', icon: Palette, roles: ['super_admin'] },
    { id: 'users', label: 'Identity', icon: Shield, roles: ['super_admin'] },
    { id: 'inquiries', label: 'Signals', icon: MessageSquare, roles: ['super_admin'] },
    { id: 'logs', label: 'Telemetry', icon: Terminal, roles: ['super_admin'] },
  ].filter(t => t.roles.includes(user?.role || ''));

  if (isLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-950 font-black uppercase tracking-[0.3em] text-blue-500">Synchronizing...</div>;
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-10">
        {/* Sidebar Nav */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="glass p-6 sticky top-32">
            <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/5">
               <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500 shadow-inner">
                  <Zap size={20} fill="currentColor" />
               </div>
               <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Terminal {user.role.split('_')[0]}</div>
                  <div className="text-sm font-black italic uppercase tracking-tighter truncate max-w-[150px]">{user.name}</div>
               </div>
            </div>

            <div className="flex flex-col gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-3 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all",
                      isActive 
                        ? "bg-blue-600 text-white shadow-2xl shadow-blue-500/30" 
                        : "text-slate-500 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] text-red-500 hover:bg-red-500/10 transition-all mt-6"
              >
                <LogOut className="w-4 h-4" />
                Terminate Session
              </button>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-grow min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {activeTab === 'dashboard' && <DashboardOverview stats={stats} inquiries={inquiries} products={products} />}
              {activeTab === 'products' && <ProductsManagement products={products} setProducts={setProducts} categories={categories} />}
              {activeTab === 'pages' && <PageBuilder />}
              {activeTab === 'faq' && <FAQManager />}
              {activeTab === 'categories' && <CategoriesManagement categories={categories} setCategories={setCategories} />}
              {activeTab === 'builder' && <BuilderTab />}
              {activeTab === 'users' && <UserManagement />}
              {activeTab === 'inquiries' && <InquiriesLogs inquiries={inquiries} setInquiries={setInquiries} />}
              {activeTab === 'logs' && <LogViewer />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

const DashboardOverview = ({ stats, inquiries, products }: { stats: any[], inquiries: Inquiry[], products: Product[] }) => {
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter">System <span className="neon-text">Telemetry</span></h2>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-2">Active infrastructure status and acquisition nodes</p>
        </div>
        <div className="hidden md:block">
           <div className="flex items-center gap-2 px-6 py-3 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500/80">Infrastructure Live</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="glass p-10 relative group overflow-hidden border-white/5 hover:border-blue-500/20 transition-all active:scale-95">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] -mr-16 -mt-16 rounded-full blur-3xl group-hover:bg-blue-600/10 transition-all duration-700" />
               <div className={cn("w-14 h-14 rounded-3xl bg-white/5 flex items-center justify-center mb-8 border border-white/5 shadow-inner", stat.color)}>
                  <Icon className="w-6 h-6" />
               </div>
               <div className="text-5xl font-black mb-2 italic tracking-tighter">{stat.value}</div>
               <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-blue-500 transition-colors">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="glass p-12">
           <div className="flex items-center justify-between mb-10">
             <h3 className="text-2xl font-black uppercase tracking-tighter italic">Signal <span className="neon-text">Activity</span></h3>
             <MessageSquare className="w-6 h-6 text-slate-700" />
           </div>
           <div className="space-y-5">
              {inquiries.slice(0, 6).map((inq, i) => (
                <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-all group cursor-default">
                   <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-500 font-bold text-xs shadow-inner">SIG</div>
                      <div>
                        <div className="font-black text-xs uppercase tracking-widest group-hover:text-blue-500 transition-colors">{inq.productName}</div>
                        <div className="text-[10px] text-slate-600 font-black uppercase mt-1 tracking-tighter opacity-60">{new Date(inq.timestamp).toLocaleString()}</div>
                      </div>
                   </div>
                   <div className="text-emerald-500 text-[10px] font-black uppercase tracking-widest">Active</div>
                </div>
              ))}
              {inquiries.length === 0 && <div className="text-slate-500 text-center py-20 font-black uppercase text-[10px] tracking-widest opacity-30">No active signals detected.</div>}
           </div>
        </div>

        <div className="glass p-12">
           <div className="flex items-center justify-between mb-10">
             <h3 className="text-2xl font-black uppercase tracking-tighter italic">Asset <span className="neon-text">Telemetry</span></h3>
             <TrendingUp className="w-6 h-6 text-slate-700" />
           </div>
           <div className="space-y-5">
              {products.sort((a,b) => (b.clicks || 0) - (a.clicks || 0)).slice(0, 6).map((p, i) => (
                <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-purple-500/30 transition-all group cursor-default">
                   <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-purple-600/10 flex items-center justify-center text-purple-500 font-black text-xs shadow-inner">0{i+1}</div>
                      <div>
                        <div className="font-black text-xs uppercase tracking-widest group-hover:text-purple-500 transition-colors">{p.title}</div>
                        <div className="text-[10px] text-slate-600 font-black uppercase mt-1 tracking-tighter opacity-60">{p.category}</div>
                      </div>
                   </div>
                   <div className="text-right">
                      <div className="text-xl font-black italic tracking-tighter">{p.clicks || 0}</div>
                      <div className="text-[8px] text-slate-500 font-black uppercase tracking-widest">Grid Events</div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

const ProductsManagement = ({ products, setProducts, categories }: { products: Product[], setProducts: (p: Product[]) => void, categories: Category[] }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<Partial<Product> | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;

    let updated: Product[];
    if (form.id) {
      updated = products.map(p => p.id === form.id ? { ...p, ...form } : p) as Product[];
    } else {
      const newProd: Product = {
        ...form as Product,
        id: Math.random().toString(36).substr(2, 9),
        clicks: 0,
        whatsappClicks: 0,
        createdAt: Date.now(),
        status: form.status || 'active',
      };
      updated = [...products, newProd];
    }
    setProducts(updated);
    saveProducts(updated);
    setIsEditing(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Terminate this asset protocol?')) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      saveProducts(updated);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">Inventory <span className="neon-text">Manifest</span></h2>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">Direct control of digital asset protocols</p>
        </div>
        <button
          onClick={() => {
            setForm({ title: '', description: '', price: 0, discountPrice: 0, features: [], icon: 'Zap', category: 'Subscriptions', status: 'active', isFeatured: false, badge: '' });
            setIsEditing(true);
          }}
          className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 transition-all text-xs uppercase tracking-widest"
        >
          <Plus size={16} /> Deploy New Asset
        </button>
      </div>

      <div className="glass overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 text-[10px] uppercase tracking-[0.2em] font-black text-slate-500 bg-white/5">
              <th className="px-10 py-8 text-center w-20">#</th>
              <th className="px-10 py-8">Asset Intel</th>
              <th className="px-10 py-8">Rate Protocol</th>
              <th className="px-10 py-8">Taxonomy</th>
              <th className="px-10 py-8 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm font-medium">
            {products.map((p, idx) => (
              <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                <td className="px-10 py-8 text-center text-xs font-black text-slate-700 group-hover:text-blue-500">{(idx + 1).toString().padStart(2, '0')}</td>
                <td className="px-10 py-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/5 border border-white/5 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                      <Zap size={20} />
                    </div>
                    <div>
                      <div className="font-black text-xs uppercase tracking-widest group-hover:text-blue-500 transition-colors flex items-center gap-2">
                        {p.title}
                        {p.isFeatured && <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />}
                      </div>
                      <div className="text-[10px] text-slate-600 font-bold mt-1 max-w-xs truncate">{p.description}</div>
                    </div>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="font-black text-xs">{formatCurrency(p.discountPrice || p.price)}</div>
                  {p.discountPrice ? <div className="text-[10px] text-slate-700 line-through font-bold mt-1 opacity-50">{formatCurrency(p.price)}</div> : <div className="text-[10px] text-slate-700 uppercase font-black mt-1">Standard</div>}
                </td>
                <td className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-slate-500 italic">
                  {p.category}
                </td>
                <td className="px-10 py-8">
                  <div className="flex justify-end gap-3 text-slate-600">
                    <button 
                      onClick={() => { setForm(p); setIsEditing(true); }}
                      className="p-3 hover:bg-white/5 rounded-xl hover:text-blue-500 transition-all border border-transparent hover:border-white/10"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(p.id)}
                      className="p-3 hover:bg-red-500/10 rounded-xl hover:text-red-500 transition-all border border-transparent hover:border-red-500/10"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {isEditing && form && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -30 }}
              className="w-full max-w-3xl glass p-10 shadow-[0_0_100px_rgba(0,0,0,0.5)] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">{form.id ? 'Refine' : 'Initialize'} <span className="neon-text">Asset Protocol</span></h3>
                <button onClick={() => setIsEditing(false)} className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white transition-all"><X /></button>
              </div>

              <form onSubmit={handleSave} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Asset Identity</label>
                    <input 
                      type="text" 
                      required
                      value={form.title}
                      onChange={(e) => setForm({...form, title: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Taxonomy Hub</label>
                    <select 
                      value={form.category}
                      onChange={(e) => setForm({...form, category: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    >
                      {categories.map(c => <option key={c.id} value={c.name} className="bg-slate-900">{c.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Intel Description</label>
                  <textarea 
                    rows={4} 
                    required
                    value={form.description}
                    onChange={(e) => setForm({...form, description: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Standard Rate ($)</label>
                    <input 
                      type="number" 
                      required
                      step="0.01"
                      value={form.price}
                      onChange={(e) => setForm({...form, price: parseFloat(e.target.value)})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Discount Protocol ($)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={form.discountPrice || ''}
                      onChange={(e) => setForm({...form, discountPrice: parseFloat(e.target.value) || 0})}
                      className="w-full bg-white/5 border border-emerald-500/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-emerald-500 font-bold text-emerald-500" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Asset Badge</label>
                    <input 
                      type="text" 
                      placeholder="e.g. HOT, NEW"
                      value={form.badge}
                      onChange={(e) => setForm({...form, badge: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold uppercase" 
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500"><Star size={20} /></div>
                      <div>
                        <div className="text-xs font-black uppercase tracking-widest">Featured Priority</div>
                        <div className="text-[10px] text-slate-500 font-bold mt-0.5">High-visibility grid placement</div>
                      </div>
                   </div>
                   <button 
                     type="button"
                     onClick={() => setForm({...form, isFeatured: !form.isFeatured})}
                     className={cn(
                       "w-12 h-6 rounded-full relative transition-all",
                       form.isFeatured ? "bg-blue-600" : "bg-slate-700"
                     )}
                   >
                     <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", form.isFeatured ? "left-7" : "left-1")} />
                   </button>
                </div>

                <div className="flex gap-4 pt-6">
                   <button type="submit" className="flex-grow py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-2xl shadow-blue-500/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs">
                      <Save className="w-5 h-5" /> SYNC TO GRID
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

const CategoriesManagement = ({ categories, setCategories }: { categories: Category[], setCategories: React.Dispatch<React.SetStateAction<Category[]>> }) => {
   const [name, setName] = useState('');

   const handleAdd = (e: React.FormEvent) => {
     e.preventDefault();
     if (!name) return;
     const updated = [...categories, { id: Math.random().toString(36).substr(2, 9), name }];
     setCategories(updated);
     saveCategories(updated);
     setName('');
   };

   const handleDelete = (id: string) => {
     const updated = categories.filter(c => c.id !== id);
     setCategories(updated);
     saveCategories(updated);
   };

   return (
     <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-black">Product <span className="neon-text">Taxonomy</span></h2>
          <p className="text-slate-400">Classify your digital inventory.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="glass p-8">
              <h3 className="font-bold mb-6">New Category</h3>
              <form onSubmit={handleAdd} className="space-y-4">
                 <input 
                   type="text" 
                   placeholder="Category Name" 
                   value={name}
                   onChange={e => setName(e.target.value)}
                   className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500/50"
                 />
                 <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-xl transition-all">
                   Create Category
                 </button>
              </form>
           </div>
           
           <div className="glass p-8">
              <h3 className="font-bold mb-6">Existing Classifications</h3>
              <div className="space-y-3">
                 {categories.map(c => (
                   <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                      <span className="font-medium">{c.name}</span>
                      <button onClick={() => handleDelete(c.id)} className="text-red-400 hover:text-red-500"><Trash2 className="w-4 h-4"/></button>
                   </div>
                 ))}
              </div>
           </div>
        </div>
     </div>
   );
};

const SecurityTab = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  
  const handleUpdate = () => {
    alert('Security protocols updated. Use terminal authentication next time.');
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="glass p-12 space-y-10">
        <div className="text-center">
          <div className="w-20 h-20 rounded-3xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-6 text-purple-500">
            <Lock size={40} />
          </div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">Cipher <span className="neon-text">Lock</span></h2>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-2">Manage access credentials</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Administrator Identity</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition-all font-bold"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Access Key Protocol</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition-all font-bold"
            />
          </div>
          <button 
            onClick={handleUpdate}
            className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-2xl shadow-blue-500/40 text-sm uppercase tracking-widest"
          >
            Update Cipher Grid
          </button>
        </div>
      </div>
    </div>
  );
};

const InquiriesLogs = ({ inquiries, setInquiries }: { inquiries: Inquiry[], setInquiries: (inqs: Inquiry[]) => void }) => {
   const handleClear = () => {
    if (confirm('Initiate grid wipe? All captured signal logs will be terminated.')) {
      clearInquiries();
      setInquiries([]);
    }
   };

   return (
     <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter">Signal <span className="neon-text">Intercepts</span></h2>
            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">Intercented customer acquisition protocols</p>
          </div>
          <button 
            onClick={handleClear}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-500/10 text-red-500 font-black text-[10px] uppercase tracking-widest hover:bg-red-500/20 transition-all border border-red-500/20"
          >
            <Trash2 size={14} /> Wipe Grid
          </button>
        </div>

        <div className="glass overflow-hidden">
           <table className="w-full text-left">
              <thead>
                 <tr className="border-b border-white/5 text-[10px] uppercase tracking-[0.2em] font-black text-slate-500">
                    <th className="px-10 py-8">Signal ID</th>
                    <th className="px-10 py-8">Asset Intel</th>
                    <th className="px-10 py-8">Grid Timestamp</th>
                    <th className="px-10 py-8 text-right">Status</th>
                 </tr>
              </thead>
              <tbody className="text-sm">
                 {inquiries.map(inq => (
                   <tr key={inq.id} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                      <td className="px-10 py-8 font-mono text-xs text-slate-600 font-bold group-hover:text-blue-500/50">#{inq.id}</td>
                      <td className="px-10 py-8">
                        <div className="font-black text-xs uppercase tracking-widest group-hover:text-blue-500 transition-colors">{inq.productName}</div>
                        <div className="text-[10px] text-slate-600 mt-1 font-bold">Manual WhatsApp Protocol</div>
                      </td>
                      <td className="px-10 py-8 font-black text-[10px] uppercase tracking-widest text-slate-500">{new Date(inq.timestamp).toLocaleString()}</td>
                      <td className="px-10 py-8 text-right">
                         <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-500 font-black uppercase tracking-tighter">Captured</span>
                      </td>
                   </tr>
                 ))}
                 {inquiries.length === 0 && (
                   <tr>
                      <td colSpan={4} className="px-10 py-32 text-center">
                         <MessageSquare size={48} className="mx-auto mb-6 text-slate-800" />
                         <div className="text-slate-500 font-black italic uppercase tracking-widest">No active signals detected in the grid.</div>
                      </td>
                   </tr>
                 )}
              </tbody>
           </table>
        </div>
     </div>
   );
};

export default Admin;
