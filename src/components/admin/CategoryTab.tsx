import React, { useState } from 'react';
import { Plus, Trash2, Tag, Save } from 'lucide-react';
import { Category } from '../../types';
import { saveCategories } from '../../services/store';

interface CategoryTabProps {
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
}

const CategoryTab = ({ categories, setCategories }: CategoryTabProps) => {
  const [newCat, setNewCat] = useState('');

  const addCategory = () => {
    if (!newCat.trim()) return;
    const cat: Category = {
      id: Date.now().toString(),
      name: newCat.trim()
    };
    const updated = [...categories, cat];
    setCategories(updated);
    saveCategories(updated);
    setNewCat('');
  };

  const deleteCategory = (id: string) => {
    const updated = categories.filter(c => c.id !== id);
    setCategories(updated);
    saveCategories(updated);
  };

  return (
    <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-2">
      <div>
        <h2 className="text-3xl font-black mb-1 italic uppercase tracking-tighter">Category <span className="neon-text">Taxonomy</span></h2>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Segment your digital inventory</p>
      </div>

      <div className="glass p-8 space-y-6">
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="New Category Name..."
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 font-bold"
          />
          <button 
            onClick={addCategory}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-black transition-all shadow-lg"
          >
            <Plus size={18} />
          </button>
        </div>

        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 group hover:border-white/20 transition-all">
              <div className="flex items-center gap-3">
                <Tag size={16} className="text-blue-500" />
                <span className="font-bold">{cat.name}</span>
              </div>
              <button 
                onClick={() => deleteCategory(cat.id)}
                className="p-2 text-slate-500 hover:text-red-500 transition-colors"
                title="Delete Protocol"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryTab;
