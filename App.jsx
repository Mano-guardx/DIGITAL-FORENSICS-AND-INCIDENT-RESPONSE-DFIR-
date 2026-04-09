import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import IncidentMonitor from './pages/IncidentMonitor'
import Reports from './pages/Reports'
import { LayoutDashboard, ShieldAlert, FileText, Activity } from 'lucide-react'

function Sidebar() {
  const location = useLocation()
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Incident Monitor', path: '/monitor', icon: ShieldAlert },
    { name: 'Reports', path: '/reports', icon: FileText },
  ]
  
  return (
    <div className="w-64 h-screen bg-cyber-panel border-r border-cyber-border p-4 hidden sm:flex flex-col relative z-20 shadow-2xl">
      <div className="flex items-center gap-3 mb-8 px-2 mt-4">
        <Activity className="text-cyber-green w-8 h-8 animate-pulse-fast drop-shadow-[0_0_8px_rgba(0,255,65,0.8)]" />
        <h1 className="text-xl font-bold font-mono tracking-wide text-cyber-text">
          <span className="text-cyber-green">Auto</span>DFIR
        </h1>
      </div>
      <nav className="flex flex-col gap-3">
        {navItems.map((item) => {
          const active = location.pathname === item.path
          return (
             <Link 
               key={item.name} 
               to={item.path} 
               className={`flex items-center gap-3 p-3 rounded transition-all duration-200 ${
                 active 
                   ? 'bg-[#0a203f] text-cyber-green border-l-4 border-cyber-green cyber-glow shadow-[inset_0_0_10px_rgba(0,255,65,0.1)]' 
                   : 'text-gray-400 hover:text-cyber-text hover:bg-white/5 border-l-4 border-transparent'
               }`}
             >
               <item.icon className="w-5 h-5" />
               <span className="font-mono text-sm uppercase tracking-wider">{item.name}</span>
             </Link>
          )
        })}
      </nav>
      <div className="mt-auto mb-4">
         <div className="p-4 bg-[rgba(5,10,17,0.5)] rounded cyber-border relative overflow-hidden backdrop-blur-sm">
           <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-green to-transparent opacity-50"></div>
           <div className="text-xs text-cyber-green font-mono mb-1 tracking-widest uppercase">SYSTEM STATUS</div>
           <div className="text-xs text-gray-300 font-mono">All Nodes Operational</div>
           <div className="w-full bg-gray-800 h-1 mt-3 rounded overflow-hidden">
             <div className="bg-cyber-green h-full w-1/3 animate-glitch opacity-80"></div>
           </div>
         </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="flex h-screen bg-cyber-bg overflow-hidden crt text-cyber-text selection:bg-cyber-green selection:text-black">
      <Sidebar />
      <div className="flex-1 overflow-y-auto relative z-10 w-full">
        {/* Subtle background effects */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] z-0" 
             style={{ backgroundImage: 'radial-gradient(circle at center, #00d2ff 0%, transparent 80%)' }}></div>
        <div className="relative z-10 min-h-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/monitor" element={<IncidentMonitor />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App
