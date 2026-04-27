import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Search, ShieldCheck, Star, Users, MessageCircle, Moon, Sun, Zap, Trash2, ChevronDown } from 'lucide-react';
import HeroSlider from '../components/sections/HeroSlider';
import ProductCard from '../components/ui/ProductCard';
import { getProducts, getCategories, getFAQs } from '../services/store';
import { Product, Category, FAQ } from '../types';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const { settings } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [dynamicFaqs, setDynamicFaqs] = useState<FAQ[]>([]);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setProducts(getProducts());
      setCategories([{ id: 'all', name: 'All' }, ...getCategories()]);
      setDynamicFaqs(getFAQs().filter(f => f.status === 'active').sort((a,b) => a.order - b.order));
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && p.status === 'active';
  });

  const testimonials = [
    { name: 'Alex Rivera', role: 'CTO @ Flux', text: 'Leko has completely streamlined how our team accesses enterprise-grade infrastructure.', avatar: 'AR' },
    { name: 'Sarah Chen', role: 'Digital Creator', text: 'The UI kits and assets are top-tier. I\'ve saved hundreds of hours on my latest projects.', avatar: 'SC' },
    { name: 'Marcus Bell', role: 'Freelancer', text: 'Quick, reliable, and premium. Exactly what you expect from a high-end marketplace.', avatar: 'MB' },
  ];

  return (
    <div className="pt-0">
      <HeroSlider />

      {/* Featured Stats */}
      <section className="py-24 bg-white/[0.02] border-y border-slate-200/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: <ShieldCheck />, title: 'Secure Delivery', desc: 'Encrypted verification', color: 'text-blue-500' },
            { icon: <Star />, title: 'Premium Only', desc: 'Vetted digital assets', color: 'text-purple-500' },
            { icon: <Users />, title: '12K+ Clients', desc: 'Trusted worldwide', color: 'text-emerald-500' },
            { icon: <MessageCircle />, title: '24/7 Support', desc: 'WhatsApp live chat', color: 'text-orange-500' },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 items-center">
              <div className={cn("w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/5", item.color)}>
                {item.icon}
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-wider">{item.title}</h4>
                <p className="text-xs text-slate-500 font-bold">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-black mb-4">Elite <span className="neon-text">Inventory</span></h2>
            <p className="text-slate-500 font-medium">Curated high-performance digital solutions.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
             <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search inventory..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                />
             </div>
             <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 overflow-x-auto max-w-full">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.name)}
                    className={cn(
                      "px-5 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap",
                      activeCategory === cat.name ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" : "text-slate-500 hover:text-white"
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {loading ? (
             [...Array(6)].map((_, i) => <div key={i} className="glass p-6 h-[400px] animate-pulse" />)
           ) : (
             <AnimatePresence mode="popLayout">
               {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
               ))}
             </AnimatePresence>
           )}
        </div>
        
        {filteredProducts.length === 0 && !loading && (
          <div className="py-20 text-center glass border-dashed">
            <Filter className="w-12 h-12 text-slate-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No products found</h3>
            <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
          </div>
        )}
      </section>

      {/* Testimonials */}
      {settings.enableTestimonials && (
        <section className="py-32 bg-gradient-to-b from-transparent to-blue-500/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 text-balance">
              <h2 className="text-5xl font-black mb-4">Elite <span className="neon-text">Reviews</span></h2>
              <p className="text-slate-500">Trusted by over 12,000 professionals globally.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <div key={i} className="glass p-10 relative group hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2">
                   <div className="absolute top-10 right-10 text-white/5 font-black text-8xl transition-colors group-hover:text-blue-500/10">"</div>
                   <div className="flex items-center gap-4 mb-8">
                      <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center font-black text-xl text-blue-500 border border-blue-500/20">
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-lg">{t.name}</div>
                        <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">{t.role}</div>
                      </div>
                   </div>
                   <p className="text-slate-400 italic text-sm leading-loose">"{t.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {settings.enableFaq && (
        <section id="faq" className="py-32 max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
              <h2 className="text-5xl font-black mb-4">System <span className="neon-text">FAQ</span></h2>
              <p className="text-slate-500">Essential intelligence for new users.</p>
          </div>
          <div className="space-y-6">
             {dynamicFaqs.map((faq) => (
               <div 
                 key={faq.id} 
                 className={cn(
                   "glass p-8 group cursor-pointer transition-all duration-500",
                   openFaq === faq.id ? "border-blue-500/50 bg-blue-500/5" : "hover:border-blue-500/30"
                 )}
                 onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
               >
                  <h3 className="font-black text-lg flex items-center justify-between transition-colors">
                    {faq.question}
                    <div className={cn(
                      "w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center transition-all",
                      openFaq === faq.id ? "bg-blue-600 text-white rotate-180" : "text-slate-600 group-hover:text-blue-500 group-hover:bg-blue-500/10"
                    )}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </h3>
                  <AnimatePresence>
                    {openFaq === faq.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                         <p className="text-sm text-slate-500 leading-loose font-medium pt-6 mt-6 border-t border-white/5">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
             ))}
             {dynamicFaqs.length === 0 && (
               <div className="text-center py-20 text-slate-500 font-bold uppercase tracking-widest text-xs opacity-30">
                 No active FAQ intel modules detected.
               </div>
             )}
          </div>
        </section>
      )}
      
      {/* Contact */}
      <section id="contact" className="py-32 max-w-7xl mx-auto px-6">
         <div className="glass p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] -mr-64 -mt-64" />
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
               <div>
                  <h2 className="text-6xl font-black mb-8 leading-tight">Secure your <br/> <span className="neon-text">Premium Pass.</span></h2>
                  <p className="text-slate-500 text-lg mb-12 font-medium">
                    Our support grid is active 24/7. Reach out for deployment assistance or bulk acquisition protocols.
                  </p>
                  <div className="space-y-8">
                     <div className="flex gap-6 items-center">
                        <div className="w-16 h-16 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center">
                           <MessageCircle className="text-emerald-500 w-7 h-7" />
                        </div>
                        <div>
                           <div className="text-xs uppercase tracking-widest text-slate-500 font-black mb-1">WhatsApp Grid</div>
                           <div className="text-xl font-black">+{settings.whatsappNumber}</div>
                        </div>
                     </div>
                     <div className="flex gap-6 items-center">
                        <div className="w-16 h-16 rounded-3xl bg-blue-500/5 border border-blue-500/10 flex items-center justify-center">
                           <ShieldCheck className="text-blue-500 w-7 h-7" />
                        </div>
                        <div>
                           <div className="text-xs uppercase tracking-widest text-slate-500 font-black mb-1">Encrypted Support</div>
                           <div className="text-xl font-black">support@lekopremium.com</div>
                        </div>
                     </div>
                  </div>
               </div>
               
               <form className="glass p-8 border-white/5 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                     <input type="text" placeholder="Identity" className="bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500/50 font-bold" />
                     <input type="text" placeholder="Secure Email" className="bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500/50 font-bold" />
                  </div>
                  <input type="text" placeholder="Protocol Subject" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500/50 font-bold" />
                  <textarea rows={5} placeholder="Intelligence Details..." className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500/50 resize-none font-bold"></textarea>
                  <button className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-2xl shadow-blue-500/40 text-lg">
                    DISPATCH SIGNAL
                  </button>
               </form>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;

