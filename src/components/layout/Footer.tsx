import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Github, Twitter, Linkedin, Mail, Shield, Instagram, MessageSquare } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const Footer = () => {
  const { settings } = useTheme();
  const currentYear = new Date().getFullYear();

  const socialIcons = [
    { id: 'whatsapp', icon: MessageSquare, href: `https://wa.me/${settings.whatsappNumber}` },
    { id: 'twitter', icon: Twitter, href: settings.socialLinks.twitter },
    { id: 'linkedin', icon: Linkedin, href: settings.socialLinks.linkedin },
    { id: 'instagram', icon: Instagram, href: settings.socialLinks.instagram },
    { id: 'github', icon: Github, href: settings.socialLinks.github },
  ].filter(s => s.href);

  const footerLinks = settings.navigation?.footer || [
    { id: '1', label: 'Terms', href: '/legal/terms', type: 'internal', order: 1 },
    { id: '2', label: 'Privacy', href: '/legal/privacy', type: 'internal', order: 2 },
  ];

  return (
    <footer className="bg-white/80 dark:bg-black/80 border-t border-slate-200/10 dark:border-white/5 pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div 
                className="w-12 h-12 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform"
                style={{ backgroundImage: `linear-gradient(to bottom right, ${settings.primaryColor}, ${settings.secondaryColor})` }}
              >
                <Zap className="text-white w-7 h-7 font-black" fill="currentColor" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase whitespace-nowrap italic">{settings.siteName}</span>
            </Link>
            <p className="text-slate-500 text-[10px] leading-loose mb-10 font-bold uppercase tracking-widest opacity-80">
              {settings.tagline}
            </p>
            <div className="flex gap-4">
               {socialIcons.map((social) => (
                 <a 
                   key={social.id} 
                   href={social.href} 
                   target="_blank" 
                   rel="noreferrer"
                   className="w-12 h-12 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all bg-white dark:bg-white/5 active:scale-90"
                 >
                   <social.icon className="w-5 h-5" />
                 </a>
               ))}
            </div>
          </div>

          <div>
            <h4 className="font-black text-[10px] mb-8 uppercase tracking-[0.2em] text-slate-700">Infrastructure</h4>
            <ul className="space-y-4 text-[10px] text-slate-500 font-black uppercase tracking-widest">
              <li><Link to="/#products" className="hover:text-blue-500 transition-colors">Elite Assets</Link></li>
              <li><Link to="/#faq" className="hover:text-blue-500 transition-colors">Intel Matrix</Link></li>
              <li><Link to="/#contact" className="hover:text-blue-500 transition-colors">Support Grid</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[10px] mb-8 uppercase tracking-[0.2em] text-slate-700">Governance</h4>
            <ul className="space-y-4 text-[10px] text-slate-500 font-black uppercase tracking-widest">
              {footerLinks.sort((a,b) => a.order - b.order).map(link => (
                <li key={link.id}>
                  {link.type === 'internal' ? (
                    <Link to={link.href} className="hover:text-blue-500 transition-colors">{link.label}</Link>
                  ) : (
                    <a href={link.href} target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors">{link.label}</a>
                  )}
                </li>
              ))}
              <li><Link to="/admin" className="hover:text-blue-500 transition-colors">Grid Access</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-xs mb-8 uppercase tracking-[0.2em] text-slate-400">Integrity</h4>
            <div className="glass p-8 border-dashed border-white/10 relative overflow-hidden group">
              <div className="absolute inset-0 bg-emerald-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="text-emerald-500 w-6 h-6" />
                  <span className="text-xs font-black uppercase tracking-widest">Verified Pass</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  Leko maintains strict relational sync with official providers to ensure terminal state delivery.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200/10 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-[11px] font-black uppercase tracking-widest">
            &copy; {currentYear} {settings.siteName} System. All protocols active.
          </p>
          <div className="flex gap-8 text-[10px] uppercase font-black tracking-[0.2em] text-slate-500">
             <a href="#" className="hover:text-blue-500 transition-colors">Infrastructure</a>
             <a href="#" className="hover:text-blue-500 transition-colors">Stability</a>
             <a href="#" className="hover:text-blue-500 transition-colors">Auth</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

