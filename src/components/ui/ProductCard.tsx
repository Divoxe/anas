import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Check, ArrowRight, Zap, Cloud, Layout, Star } from 'lucide-react';
import { Product } from '../../types';
import { formatCurrency, cn } from '../../lib/utils';
import { addInquiry, saveProducts, getProducts, getSettings } from '../../services/store';

interface ProductCardProps {
  product: Product;
}

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Zap': return <Zap className="w-6 h-6" />;
    case 'Cloud': return <Cloud className="w-6 h-6" />;
    case 'Layout': return <Layout className="w-6 h-6" />;
    default: return <Zap className="w-6 h-6" />;
  }
};

const ProductCard = ({ product }: ProductCardProps) => {
  const settings = getSettings();

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const phone = settings.whatsappNumber;
    const text = settings.whatsappTemplate.replace('[PRODUCT_NAME]', product.title);
    
    // Log inquiry
    addInquiry({
      id: Math.random().toString(36).substr(2, 9),
      productId: product.id,
      productName: product.title,
      timestamp: Date.now(),
    });

    // Track click
    const all = getProducts();
    const updated = all.map(p => p.id === product.id ? { ...p, whatsappClicks: (p.whatsappClicks || 0) + 1 } : p);
    saveProducts(updated);

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleCardClick = () => {
    const all = getProducts();
    const updated = all.map(p => p.id === product.id ? { ...p, clicks: p.clicks + 1 } : p);
    saveProducts(updated);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={handleCardClick}
      className={cn(
        "glass glass-hover p-8 flex flex-col h-full group relative overflow-hidden",
        product.isFeatured && "border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.1)]"
      )}
    >
      {/* Badges */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 items-end z-10">
        {product.isFeatured && (
          <div className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-blue-500/40 uppercase tracking-tighter">
            <Star className="w-3 h-3 fill-current" /> Featured
          </div>
        )}
        {product.badge && (
          <div className="bg-white/10 dark:bg-black/20 text-blue-400 text-[10px] font-black px-3 py-1 rounded-full border border-blue-500/20 uppercase tracking-widest">
            {product.badge}
          </div>
        )}
      </div>

      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-700">
        <div className="text-blue-500">{getIcon(product.icon)}</div>
      </div>

      <div className="flex-grow">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{product.category}</span>
        </div>
        <h3 className="text-2xl font-black mb-4 group-hover:text-blue-500 transition-colors leading-tight">{product.title}</h3>
        <p className="text-slate-500 text-sm mb-8 leading-loose font-medium">{product.description}</p>

        <div className="space-y-4 mb-10">
          {product.features.slice(0, 4).map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4 text-xs font-bold text-slate-400">
              <div className="w-6 h-6 rounded-lg bg-blue-500/5 flex items-center justify-center flex-shrink-0 border border-blue-500/10">
                <Check className="w-3 h-3 text-blue-500" />
              </div>
              {feature}
            </div>
          ))}
        </div>
      </div>

      <div className="pt-8 border-t border-slate-200/10 dark:border-white/5 flex items-center justify-between">
        <div>
          {product.discountPrice ? (
            <>
              <div className="text-xs text-slate-500 line-through opacity-50 mb-1">{formatCurrency(product.price)}</div>
              <div className="text-3xl font-black text-blue-500">{formatCurrency(product.discountPrice)}</div>
            </>
          ) : (
            <>
              <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Standard Rate</div>
              <div className="text-3xl font-black">{formatCurrency(product.price)}</div>
            </>
          )}
        </div>
        
        <button
          onClick={handleWhatsApp}
          className="flex items-center gap-3 px-6 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-500/30 group/btn"
        >
          <MessageSquare className="w-5 h-5 flex-shrink-0" />
          <span className="hidden sm:inline">Acquire</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;

