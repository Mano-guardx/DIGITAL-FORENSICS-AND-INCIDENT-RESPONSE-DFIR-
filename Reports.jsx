import React from 'react';
import { FileText, Search, Filter } from 'lucide-react';

export default function Reports() {
  const mockReports = [
    { id: 'INC-A1B2C3D4', date: '2024-04-08', risk: 92, status: 'Resolved' },
    { id: 'INC-E5F6G7H8', date: '2024-04-05', risk: 45, status: 'Archived' },
    { id: 'INC-I9J0K1L2', date: '2024-03-29', risk: 12, status: 'Archived' },
  ];

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <header className="flex justify-between items-end border-b border-cyber-border pb-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold font-mono tracking-tight text-white mb-2 shadow-cyber-green flex items-center gap-3">
            <FileText className="text-cyber-green w-6 h-6" />
            Historical Reports
          </h2>
          <p className="text-gray-400 font-mono text-xs uppercase tracking-widest">Archive of all past DFIR investigations</p>
        </div>
        <div className="flex gap-2">
           <div className="relative">
             <Search className="w-4 h-4 text-gray-500 absolute top-1/2 left-3 -translate-y-1/2" />
             <input type="text" placeholder="Search..." className="bg-cyber-bg border border-cyber-border rounded pl-9 pr-4 py-2 text-sm font-mono text-white focus:outline-none focus:border-cyber-green w-64" />
           </div>
           <button className="bg-cyber-panel border border-cyber-border px-4 py-2 rounded text-gray-300 hover:text-white transition-colors">
             <Filter className="w-4 h-4" />
           </button>
        </div>
      </header>

      <div className="bg-cyber-panel/50 border border-cyber-border rounded overflow-hidden">
         <table className="w-full text-left font-mono">
            <thead className="bg-[#050a11] text-xs text-cyber-blue uppercase tracking-widest border-b border-cyber-border">
               <tr>
                  <th className="px-6 py-4">Incident ID</th>
                  <th className="px-6 py-4">Date Detected</th>
                  <th className="px-6 py-4">Risk Score</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
               </tr>
            </thead>
            <tbody>
               {mockReports.map((r, i) => (
                 <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-gray-300 max-w-[200px] truncate">{r.id}</td>
                    <td className="px-6 py-4 text-gray-400">{r.date}</td>
                    <td className="px-6 py-4">
                       <span className={`px-2 py-1 rounded text-xs ${r.risk > 80 ? 'bg-cyber-red/20 text-cyber-red border border-cyber-red/30' : r.risk > 40 ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30' : 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30'}`}>{r.risk}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-400">{r.status}</td>
                    <td className="px-6 py-4 text-right">
                       <button className="text-cyber-blue text-xs uppercase hover:underline">View PDF</button>
                    </td>
                 </tr>
               ))}
               {mockReports.length === 0 && (
                 <tr><td colSpan="5" className="text-center py-8 text-gray-500">No reports found.</td></tr>
               )}
            </tbody>
         </table>
      </div>
    </div>
  )
}
