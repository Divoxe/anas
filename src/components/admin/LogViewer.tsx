import React, { useState, useEffect } from 'react';
import { Activity, Clock, User as UserIcon, Terminal, Search, ShieldCheck } from 'lucide-react';
import { ActivityLog } from '../../types';
import { getLogs } from '../../services/store';
import { useAuth } from '../../context/AuthContext';

const LogViewer = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    setLogs(getLogs());
  }, []);

  const filteredLogs = logs.filter(l => 
    l.action.toLowerCase().includes(filter.toLowerCase()) || 
    l.userName.toLowerCase().includes(filter.toLowerCase()) ||
    (l.details && l.details.toLowerCase().includes(filter.toLowerCase()))
  );

  if (user?.role !== 'super_admin') {
    return (
      <div className="glass p-12 text-center">
         <ShieldCheck className="w-16 h-16 text-emerald-500/50 mx-auto mb-6" />
         <h2 className="text-2xl font-black italic uppercase tracking-tighter">Telemetry <span className="neon-text">Restricted</span></h2>
         <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-2 max-w-sm mx-auto">
           System activity reconnaissance is restricted to Super Admin protocols.
         </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">System <span className="neon-text">Telemetry</span></h2>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">Real-time infrastructure activity logs</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="Search logs..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:border-blue-500 font-bold text-xs uppercase tracking-widest"
          />
        </div>
      </div>

      <div className="glass overflow-hidden">
        <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
          {filteredLogs.length === 0 ? (
            <div className="p-20 text-center text-slate-600 font-black uppercase text-xs tracking-widest">
              No telemetry data detected.
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {filteredLogs.map((log) => (
                <div key={log.id} className="p-8 hover:bg-white/[0.02] transition-colors group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Terminal size={18} />
                      </div>
                      <div>
                        <div className="font-black text-xs uppercase tracking-widest text-white group-hover:text-blue-500 transition-colors">{log.action}</div>
                        <div className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-tighter">
                          {log.details || 'Standard infrastructure event'}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2 text-right">
                       <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400">
                          <UserIcon size={12} className="text-slate-600" />
                          {log.userName}
                       </div>
                       <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-600">
                          <Clock size={12} className="text-slate-700" />
                          {new Date(log.timestamp).toLocaleString()}
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LogViewer;
