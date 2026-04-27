import React from 'react';
import { motion } from 'motion/react';
import { Zap, ChevronRight, Play, Shield, Globe, Cpu } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6 tracking-wider uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Next-Gen Digital Marketplace
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black leading-tight mb-6">
              Empower Your <br />
              <span className="neon-text">Digital Nexus</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-lg mb-10 leading-relaxed">
              Premium subscriptions, elite services, and high-end digital assets 
              crafted for the modern professional. Seamless delivery via WhatsApp.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-xl shadow-blue-500/10"
              >
                Explore Products
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="flex items-center gap-3 px-8 py-4 glass border-white/10 font-bold rounded-2xl hover:bg-white/5 transition-all">
                <Play className="w-5 h-5 fill-current" />
                How it Works
              </button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8">
              {[
                { label: 'Users', value: '12K+' },
                { label: 'Products', value: '450+' },
                { label: 'Success', value: '99%' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            {/* Visual focus element: 3D-ish looking stack of glass cards */}
            <div className="relative w-full aspect-square">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-[100px] opacity-30 animate-pulse" />
              
              <motion.div 
                animate={{ rotateY: 5, rotateX: -5 }}
                transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute inset-0 flex items-center justify-center p-8"
              >
                <div className="relative w-full max-w-sm glass aspect-[3/4] p-8 flex flex-col justify-between overflow-hidden group">
                   <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-colors" />
                   
                   <div className="flex justify-between items-start">
                     <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <Cpu className="w-8 h-8 text-blue-400" />
                     </div>
                     <Shield className="text-white/20 w-8 h-8" />
                   </div>

                   <div>
                     <div className="h-4 w-32 bg-white/5 rounded pl-2 mb-4" />
                     <div className="text-3xl font-bold mb-4 leading-tight">Quantum Alpha <br/> Subscription</div>
                     <div className="flex gap-2 mb-6">
                        <div className="h-2 w-12 bg-blue-500 rounded-full" />
                        <div className="h-2 w-8 bg-white/10 rounded-full" />
                        <div className="h-2 w-8 bg-white/10 rounded-full" />
                     </div>
                   </div>

                   <div className="flex items-center justify-between">
                      <div className="text-xl font-bold">$129.00</div>
                      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/40">
                         <Globe className="w-5 h-5" />
                      </div>
                   </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Subtle decoration elements */}
          <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-blue-500/20 rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-blue-500/20 rounded-bl-3xl" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
