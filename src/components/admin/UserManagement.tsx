import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Shield, Mail, User as UserIcon, Lock, CheckCircle, XCircle, MoreVertical } from 'lucide-react';
import { User, UserRole } from '../../types';
import { getUsers, saveUsers, addLog } from '../../services/store';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

const UserManagement = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<Partial<User> | null>(null);

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form || !currentUser) return;

    let updated: User[];
    const action = form.id ? 'Updated User' : 'Created User';
    
    if (form.id) {
      updated = users.map(u => u.id === form.id ? { ...u, ...form } : u) as User[];
    } else {
      const newUser: User = {
        ...form as User,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: Date.now(),
        status: 'active'
      };
      updated = [...users, newUser];
    }

    setUsers(updated);
    saveUsers(updated);
    setIsEditing(false);
    setForm(null);

    addLog({
      userId: currentUser.id,
      userName: currentUser.name,
      action,
      details: `${action}: ${form.email}`
    });
  };

  const handleDelete = (id: string) => {
    if (id === 'admin') {
      alert('Master admin protocol cannot be terminated.');
      return;
    }
    if (confirm('Initiate user termination? This action is irreversible.')) {
      const deletedUser = users.find(u => u.id === id);
      const updated = users.filter(u => u.id !== id);
      setUsers(updated);
      saveUsers(updated);
      
      if (currentUser && deletedUser) {
        addLog({
          userId: currentUser.id,
          userName: currentUser.name,
          action: 'Deleted User',
          details: `Terminated protocol for ${deletedUser.email}`
        });
      }
    }
  };

  if (currentUser?.role !== 'super_admin') {
    return (
      <div className="glass p-12 text-center">
         <Shield className="w-16 h-16 text-red-500 mx-auto mb-6" />
         <h2 className="text-2xl font-black italic uppercase tracking-tighter">Access <span className="neon-text">Denied</span></h2>
         <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-2 max-w-sm mx-auto">
           Your current protocol (Manager) does not have authorization to view user identity data.
         </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">Identity <span className="neon-text">Control</span></h2>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">Manage personnel access protocols</p>
        </div>
        <button
          onClick={() => {
            setForm({ name: '', email: '', password: '', role: 'manager', status: 'active' });
            setIsEditing(true);
          }}
          className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 transition-all text-xs uppercase tracking-widest"
        >
          <Plus size={16} /> Deploy Personnel
        </button>
      </div>

      <div className="glass overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 text-[10px] uppercase tracking-[0.2em] font-black text-slate-500 bg-white/5">
              <th className="px-10 py-8">User Entity</th>
              <th className="px-10 py-8">Role Protocol</th>
              <th className="px-10 py-8">Status</th>
              <th className="px-10 py-8 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm font-medium">
            {users.map((u) => (
              <tr key={u.id} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                <td className="px-10 py-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 group-hover:text-blue-500 group-hover:border-blue-500/50 transition-all">
                      <UserIcon size={20} />
                    </div>
                    <div>
                      <div className="font-black text-xs uppercase tracking-widest group-hover:text-blue-500 transition-colors">{u.name}</div>
                      <div className="text-[10px] text-slate-600 font-bold mt-1">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className={cn(
                    "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                    u.role === 'super_admin' ? "bg-purple-500/10 text-purple-500 border border-purple-500/20" : "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                  )}>
                    <Shield size={10} />
                    {u.role.replace('_', ' ')}
                  </div>
                </td>
                <td className="px-10 py-8">
                   <div className={cn(
                    "inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest",
                    u.status === 'active' ? "text-emerald-500" : "text-red-500"
                  )}>
                    {u.status === 'active' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                    {u.status}
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="flex justify-end gap-3 text-slate-600">
                    <button 
                      onClick={() => { setForm(u); setIsEditing(true); }}
                      className="p-3 hover:bg-white/5 rounded-xl hover:text-blue-500 transition-all border border-transparent hover:border-white/10"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(u.id)}
                      disabled={u.id === 'admin'}
                      className="p-3 hover:bg-red-500/10 rounded-xl hover:text-red-500 transition-all border border-transparent hover:border-red-500/10 disabled:opacity-0"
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
              className="w-full max-w-xl glass p-10 shadow-2xl"
            >
              <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-10">Personnel <span className="neon-text">Deployment</span></h3>
              
              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-4">
                   <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Full Identity Name</label>
                    <input 
                      type="text" 
                      required
                      value={form.name}
                      onChange={(e) => setForm({...form, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Direct Signal Email</label>
                    <input 
                      type="email" 
                      required
                      value={form.email}
                      onChange={(e) => setForm({...form, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Access Key Protocol</label>
                    <input 
                      type="password" 
                      placeholder={form.id ? "Leave blank to keep current" : "Set initial pass"}
                      value={form.password}
                      onChange={(e) => setForm({...form, password: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Access Tier</label>
                      <select 
                        value={form.role}
                        onChange={(e) => setForm({...form, role: e.target.value as UserRole})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold uppercase text-[10px] tracking-widest"
                      >
                        <option value="manager" className="bg-slate-900">Manager</option>
                        <option value="super_admin" className="bg-slate-900">Super Admin</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Status</label>
                      <select 
                        value={form.status}
                        onChange={(e) => setForm({...form, status: e.target.value as 'active' | 'disabled'})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 font-bold uppercase text-[10px] tracking-widest"
                      >
                        <option value="active" className="bg-slate-900">Active</option>
                        <option value="disabled" className="bg-slate-900">Disabled</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                   <button type="submit" className="flex-grow py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-2xl transition-all uppercase tracking-widest text-xs">
                      Synchronize Identity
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

export default UserManagement;
