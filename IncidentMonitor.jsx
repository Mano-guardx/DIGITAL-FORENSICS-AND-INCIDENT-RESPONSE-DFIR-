import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Play, CheckCircle, Crosshair, Server, Database, FileCode, BrainCircuit, AlertCircle, RefreshCw } from 'lucide-react';
import LogViewer from '../components/LogViewer';
import ReportCard from '../components/ReportCard';

const API_URL = '/api'; // Configured via Vite proxy

export default function IncidentMonitor() {
  const location = useLocation();
  const navigate = useNavigate();
  const autoStart = location.state?.autoStart || false;

  const [activeStep, setActiveStep] = useState(-1);
  const [status, setStatus] = useState('idle'); // idle, running, success, error
  const [incidentData, setIncidentData] = useState({
    incidentId: null,
    logs: [],
    snapshots: null,
    report: null,
    riskScore: null
  });
  const [errorMsg, setErrorMsg] = useState(null);

  const steps = [
    { id: 'detect', label: 'Detect Incident', icon: Crosshair },
    { id: 'isolate', label: 'Isolate Resource', icon: Server },
    { id: 'snapshot', label: 'Snapshot Disk & Memory', icon: Database },
    { id: 'logs', label: 'Collect Logs', icon: FileCode },
    { id: 'analyze', label: 'Generate DFIR Report', icon: BrainCircuit }
  ];

  const startSimulation = async () => {
    setActiveStep(0);
    setStatus('running');
    setErrorMsg(null);
    setIncidentData({ incidentId: null, logs: [], snapshots: null, report: null, riskScore: null });

    try {
      // Step 0: Detect
      const resDetect = await axios.post(`${API_URL}/simulate-incident`);
      const incId = resDetect.data.incident_id;
      setIncidentData(prev => ({ ...prev, incidentId: incId }));
      
      // Step 1: Isolate
      setActiveStep(1);
      await axios.post(`${API_URL}/isolate`, { incident_id: incId });
      
      // Step 2: Snapshot
      setActiveStep(2);
      const resSnap = await axios.post(`${API_URL}/snapshot`, { incident_id: incId });
      setIncidentData(prev => ({ ...prev, snapshots: { disk: resSnap.data.disk_snapshot, mem: resSnap.data.memory_snapshot } }));
      
      // Step 3: Logs
      setActiveStep(3);
      const resLogs = await axios.post(`${API_URL}/collect-logs`, { incident_id: incId });
      setIncidentData(prev => ({ ...prev, logs: resLogs.data.logs }));
      
      // Step 4: Analyze
      setActiveStep(4);
      const resAnalyze = await axios.post(`${API_URL}/analyze`, {
        incident_id: incId,
        logs: resLogs.data.logs,
        snapshots: { disk: resSnap.data.disk_snapshot, mem: resSnap.data.memory_snapshot }
      });
      
      if (resAnalyze.data.status === 'error') throw new Error(resAnalyze.data.message);

      setIncidentData(prev => ({ 
        ...prev, 
        report: resAnalyze.data.report,
        riskScore: resAnalyze.data.risk_score
      }));
      
      setActiveStep(5); // Complete!
      setStatus('success');

    } catch (error) {
      setStatus('error');
      setErrorMsg(error.message || "An error occurred during simulation");
      console.error(error);
    }
  };

  useEffect(() => {
    if (autoStart && status === 'idle') {
      startSimulation();
    }
  }, [autoStart]);

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto h-full flex flex-col gap-6">
      <header className="flex justify-between items-center bg-cyber-panel/30 border border-cyber-border p-6 rounded">
        <div>
          <h2 className="text-2xl font-mono font-bold text-white mb-1">Incident Response Automation</h2>
          <p className="text-xs font-mono text-gray-400">UUID: {incidentData.incidentId || 'PENDING'}</p>
        </div>
        <button 
          onClick={startSimulation}
          disabled={status === 'running'}
          className={`flex items-center gap-2 px-6 py-2 rounded font-mono text-sm uppercase tracking-widest transition-all ${
            status === 'running' 
            ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
            : 'bg-cyber-blue/10 border border-cyber-blue text-cyber-blue hover:bg-cyber-blue hover:text-black hover:shadow-[0_0_15px_rgba(0,210,255,0.5)]'
          }`}
        >
          {status === 'success' || status === 'error' ? <RefreshCw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {status === 'idle' ? 'START SEQUENCE' : status === 'running' ? 'EXECUTING...' : 'RE-RUN ANALYSIS'}
        </button>
      </header>

      {/* Timeline Tracker */}
      <div className="relative py-4">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-cyber-panel -translate-y-1/2 z-0 rounded"></div>
        <div 
          className="absolute top-1/2 left-0 h-1 bg-cyber-green -translate-y-1/2 z-0 transition-all duration-1000 ease-in-out cyber-glow"
          style={{ width: `${Math.min(100, Math.max(0, activeStep * 25))}%` }}
        ></div>
        
        <div className="flex justify-between relative z-10 px-2 lg:px-8">
          {steps.map((step, idx) => {
            const isCompleted = activeStep > idx || status === 'success';
            const isActive = activeStep === idx;
            const isPending = activeStep < idx;
            
            let iconColor = 'text-gray-600 bg-cyber-bg border-gray-700';
            if (isCompleted) iconColor = 'text-cyber-green bg-[#05150a] border-cyber-green shadow-[0_0_10px_rgba(0,255,65,0.4)]';
            if (isActive) iconColor = 'text-cyber-blue bg-[#05111d] border-cyber-blue shadow-[0_0_15px_rgba(0,210,255,0.6)] animate-pulse-fast';
            if (status === 'error' && isActive) iconColor = 'text-cyber-red bg-[#1a0505] border-cyber-red animate-pulse-fast';

            return (
              <div key={idx} className="flex flex-col items-center gap-3 w-32">
                <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${iconColor}`}>
                  {isCompleted ? <CheckCircle className="w-5 h-5" /> : status === 'error' && isActive ? <AlertCircle className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
                </div>
                <span className={`text-[10px] sm:text-xs font-mono text-center uppercase tracking-wider ${isActive ? 'text-cyber-blue' : isCompleted ? 'text-cyber-green' : 'text-gray-500'}`}>
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {errorMsg && (
        <div className="bg-cyber-red/10 border-l-4 border-cyber-red p-4 rounded text-cyber-red font-mono text-sm">
          [ERROR] {errorMsg}
        </div>
      )}

      {/* Main Content Area Details */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-6 min-h-[400px]">
         <div className="flex flex-col gap-6">
            <div className="bg-[#050b14] border border-white/5 rounded p-1 flex-1 flex flex-col">
               <LogViewer logs={incidentData.logs} activeStep={activeStep} />
            </div>
         </div>
         <div className="flex flex-col gap-6">
            <ReportCard 
               report={incidentData.report} 
               riskScore={incidentData.riskScore}
               isLoading={activeStep === 4}
            />
         </div>
      </div>

    </div>
  )
}
