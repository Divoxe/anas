import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Zap, Shield, LayoutDashboard, Sun, Moon, Cloud, Layout } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useTheme } from '../../context/ThemeContext';

const getIcon = (name: string) => {
  switch (name) {
    case 'Zap': return <Zap className="w-5 h-5" />;
    case 'Shield': return <Shield className="w-5 h-5" />;
    case 'Cloud': return <Cloud className="w-5 h-5" />;
    case 'Layout': return <Layout className="w-5 h-5" />;
    default: return <Zap className="w-5 h-5" />;
  }
};

const Navbar = () => {
  const { settings, isDark, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerLinks = settings.navigation?.header || [
    { id: '1', label: 'Store', href: '/#products', type: 'internal', order: 1 },
    { id: '2', label: 'FAQ', href: '/#faq', type: 'internal', order: 2 },
    { id: '3', label: 'Contact', href: '/#contact', type: 'internal', order: 3 },
  ];

  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
        isScrolled 
          ? 'bg-black/80 backdrop-blur-md border-white/10 py-3' 
          : 'bg-transparent border-transparent py-6'
      )}
      style={{ top: settings.enableUrgencyBar ? 'auto' : 0 }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
            style={{ backgroundImage: `linear-gradient(to bottom right, ${settings.primaryColor}, ${settings.secondaryColor})` }}
          >
            <div className="text-white">{getIcon(settings.logo)}</div>
          </div>
          <span className="text-xl font-black italic uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-900 dark:from-white dark:to-white/70">
            {settings.siteName.split(' ')[0]} <span style={{ color: settings.primaryColor }}>{settings.siteName.split(' ')[1] || ''}</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {!isAdminPath && headerLinks.sort((a,b) => a.order - b.order).map((link) => (
            link.type === 'internal' ? (
              <a
                key={link.id}
                href={link.href}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-all hover:scale-110"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-all hover:scale-110"
              >
                {link.label}
              </a>
            )
          ))}
          
          <div className="w-[1px] h-4 bg-white/5 mx-2" />

          <button
            onClick={toggleTheme}
            className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group shadow-inner"
          >
            {isDark ? <Sun className="w-4 h-4 text-yellow-500 group-hover:rotate-45 transition-transform" /> : <Moon className="w-4 h-4 text-slate-800" />}
          </button>

          <Link
            to={isAdminPath ? '/' : '/login'}
            className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl border border-white/5 hover:bg-white/10 transition-all glass shadow-lg active:scale-95"
          >
            {isAdminPath ? 'INFRASTRUCTURE' : <><LayoutDashboard className="w-4 h-4 text-blue-500" /> TERMINAL</>}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleTheme} className="p-2">{isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}</button>
          <button className="text-slate-500" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 glass border-t border-white/10 p-6 md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-6">
              {headerLinks.sort((a,b) => a.order - b.order).map((link) => (
                <a key={link.id} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-sm font-black uppercase tracking-widest text-slate-300">
                  {link.label}
                </a>
              ))}
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="p-4 rounded-xl bg-blue-600 text-center font-black uppercase tracking-widest text-white text-xs">
                Admin Panel
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

