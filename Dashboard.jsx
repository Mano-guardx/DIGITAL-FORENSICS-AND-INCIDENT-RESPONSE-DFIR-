import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertTriangle, Terminal, Database, Activity, Server } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleSimulate = () => {
    navigate('/monitor', { state: { autoStart: true } });
  }

  const stats = [
    { label: 'Active Threats', value: 'ALL CLEAR', icon: Shield, color: 'text-cyber-green' },
    { label: 'Nodes SECURED', value: '142', icon: Database, color: 'text-cyber-blue' },
    { label: 'INCIDENTS YTD', value: '04', icon: AlertTriangle, color: 'text-cyber-red' },
  ];

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto h-full space-y-8">
      <header className="flex justify-between items-end border-b border-cyber-border pb-4 relative">
        <div className="absolute -bottom-[1px] left-0 w-1/3 h-[1px] bg-gradient-to-r from-cyber-green to-transparent"></div>
        <div>
          <h2 className="text-3xl font-bold font-mono tracking-tight text-white mb-2 shadow-cyber-green flex items-center gap-3">
            <Activity className="text-cyber-green w-6 h-6 border rounded border-cyber-green/30 p-1" />
            Security Overview
          </h2>
          <p className="text-gray-400 font-mono text-xs uppercase tracking-widest pl-9">Real-time threat monitoring platform</p>
        </div>
        <button 
          onClick={handleSimulate}
          className="bg-cyber-red/10 border border-cyber-red text-cyber-red hover:bg-cyber-red hover:text-black hover:shadow-[0_0_15px_rgba(255,0,60,0.5)] px-6 py-2.5 rounded font-mono text-sm uppercase tracking-widest transition-all duration-300 flex items-center gap-2 group overflow-hidden relative"
        >
          <div className="absolute inset-0 w-full h-full bg-cyber-red/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <Terminal className="w-4 h-4 relative z-10" />
          <span className="relative z-10 font-bold">Simulate Attack</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[rgba(10,25,47,0.6)] backdrop-blur-sm border border-white/5 hover:border-cyber-border transition-colors duration-300 p-6 rounded relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <div className="text-gray-500 text-xs font-mono mb-2 uppercase tracking-widest">{stat.label}</div>
                <div className={`text-3xl font-bold font-mono ${stat.color} group-hover:drop-shadow-[0_0_8px_currentColor] transition-all`}>{stat.value}</div>
              </div>
              <stat.icon className={`w-12 h-12 ${stat.color} opacity-20 group-hover:opacity-40 transition-opacity`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-cyber-panel/50 cyber-border p-8 rounded min-h-[300px] flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
          <Server className="w-16 h-16 text-cyber-green mx-auto mb-6 opacity-30 animate-pulse-fast" />
          <h3 className="font-mono text-cyber-green text-lg mb-3 tracking-widest">SYSTEM STANDBY</h3>
          <p className="text-gray-400 text-sm max-w-sm mx-auto font-mono leading-relaxed">
            The AutoDFIR multi-agent system is idle. Trigger a simulation to observe autonomous incident response natively resolving a container compromise.
          </p>
        </div>
        
        <div className="bg-cyber-panel/50 cyber-border p-6 rounded min-h-[300px] flex flex-col">
           <h3 className="font-mono text-cyber-blue text-sm mb-4 border-b border-cyber-border/50 pb-2 flex items-center gap-2">
             <Activity className="w-4 h-4" />
             NETWORK ACTIVITY LOG
           </h3>
           <div className="flex-1 font-mono text-xs text-gray-500 space-y-2 max-h-48 overflow-y-auto">
             <div className="flex gap-4"><span className="text-cyber-green/50">14:02:44</span><span>[INFO] Heartbeat from generic-web-01</span></div>
             <div className="flex gap-4"><span className="text-cyber-green/50">14:02:45</span><span>[INFO] Heartbeat from auth-db-02</span></div>
             <div className="flex gap-4"><span className="text-cyber-green/50">14:03:01</span><span>[INFO] Routine vulnerability scan initiated</span></div>
             <div className="flex gap-4"><span className="text-cyber-green/50">14:04:12</span><span>[INFO] Scan complete. 0 critical found.</span></div>
             <div className="flex gap-4"><span className="text-cyber-green/50">14:05:00</span><span>[INFO] Firewall rules synchronized</span></div>
           </div>
        </div>
      </div>
    </div>
  )
}
