import React, { useState } from 'react';
import { RBACLog } from '../types';
import { ShieldCheck, Lock, AlertOctagon, UserX } from 'lucide-react';
import { detectRBACAnomaly } from '../services/geminiService';

const mockLogs: RBACLog[] = [
  { id: 'LOG-001', user_id: 'USR-882 (Nurse-A)', role: 'Nurse - Floor A', action: 'READ', resource: 'Patient_Record_#992 (VIP Wing)', timestamp: '10:02:44', anomaly_score: 0.89, flagged: true },
  { id: 'LOG-002', user_id: 'USR-104 (Pharmacist)', role: 'Pharmacist', action: 'WRITE', resource: 'Inventory_Ledger_Oxycontin', timestamp: '09:15:22', anomaly_score: 0.12, flagged: false },
  { id: 'LOG-003', user_id: 'USR-882 (Nurse-A)', role: 'Nurse - Floor A', action: 'ACCESS', resource: 'Financial_GL_Module', timestamp: '10:05:01', anomaly_score: 0.99, flagged: true },
];

const SecurityPanel: React.FC = () => {
  const [selectedLog, setSelectedLog] = useState<RBACLog | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);

  const analyzeLog = async (log: RBACLog) => {
    setSelectedLog(log);
    setAnalyzing(true);
    setAnalysis(''); // Clear previous
    const result = await detectRBACAnomaly(log);
    setAnalysis(result);
    setAnalyzing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 rounded-full bg-slate-800 border border-slate-700">
           <ShieldCheck className="w-8 h-8 text-[#FFD700]" />
        </div>
        <div>
           <h2 className="text-2xl font-bold text-white">RBAC Intelligence & Compliance</h2>
           <p className="text-slate-400 text-sm">AI-Driven Anomaly Detection for Hospital Data Access</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Log Stream */}
        <div className="bg-[#0F0F1A] border border-slate-800 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <AlertOctagon className="w-4 h-4 text-red-500" /> Live Security Stream
            </h3>
            <div className="space-y-3">
                {mockLogs.map(log => (
                    <div 
                        key={log.id} 
                        onClick={() => analyzeLog(log)}
                        className={`p-4 rounded-lg border cursor-pointer transition-all ${log.flagged ? 'bg-red-500/5 border-red-500/30 hover:bg-red-500/10' : 'bg-slate-900 border-slate-800 hover:border-slate-600'}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className={`text-xs font-bold px-2 py-0.5 rounded ${log.flagged ? 'bg-red-500 text-white' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                {log.flagged ? 'ANOMALY DETECTED' : 'AUTHORIZED'}
                            </span>
                            <span className="text-xs font-mono text-slate-500">{log.timestamp}</span>
                        </div>
                        <div className="text-sm text-slate-300">
                            <span className="text-[#FFD700]">{log.user_id}</span> attempted <span className="font-mono text-slate-400">{log.action}</span> on <span className="text-white">{log.resource}</span>
                        </div>
                        {log.flagged && (
                            <div className="mt-2 text-xs text-red-400 flex items-center gap-1">
                                <UserX className="w-3 h-3" /> Access denied by Decision Tree Logic (Score: {log.anomaly_score})
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>

        {/* AI Analysis Detail */}
        <div className="bg-[#0F0F1A] border border-slate-800 rounded-xl p-6 flex flex-col">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#FFD700]" /> Event Analysis
            </h3>
            
            <div className="flex-1 bg-slate-900/50 rounded-lg p-4 border border-slate-800">
                {selectedLog ? (
                    <div className="space-y-4">
                        <div className="border-b border-slate-700 pb-3">
                            <p className="text-xs text-slate-500 uppercase">Target Event ID</p>
                            <p className="text-white font-mono">{selectedLog.id}</p>
                        </div>
                        
                        <div>
                            <p className="text-xs text-slate-500 uppercase mb-2">AI Assessment</p>
                            {analyzing ? (
                                <div className="text-[#FFD700] text-sm animate-pulse">Analyzing RBAC policies and behavior patterns...</div>
                            ) : (
                                <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-[#FFD700] pl-3">
                                    {analysis}
                                </p>
                            )}
                        </div>

                        {!analyzing && selectedLog.flagged && (
                             <div className="bg-red-500/10 p-3 rounded border border-red-500/30 text-xs text-red-400">
                                Recommendation: Immediate account suspension pending review by Compliance Officer.
                             </div>
                        )}
                    </div>
                ) : (
                    <div className="h-full flex items-center justify-center text-slate-500 text-sm">
                        Select a log entry to inspect.
                    </div>
                )}
            </div>
        </div>
      </div>
      
      {/* Workflow Visualization (Visual Only) */}
      <div className="bg-[#0F0F1A] border border-slate-800 rounded-xl p-6">
         <h3 className="text-white font-semibold mb-6">Pharmacy Procurement Approval Workflow</h3>
         <div className="flex items-center justify-between relative">
             {/* Line */}
             <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -z-0"></div>
             
             <WorkflowStep label="Purchase Req." sub=">$5,000" active />
             <WorkflowStep label="NLP Policy Check" sub="Auto-Compliance" active />
             <WorkflowStep label="Pharmacy Mgr." sub="Manual Approval" pending />
             <WorkflowStep label="Fin. Controller" sub="Budget Check" pending />
             <WorkflowStep label="PO_APPROVED" sub="Event Publish" isLast />
         </div>
      </div>
    </div>
  );
};

const WorkflowStep = ({ label, sub, active, pending, isLast }: any) => (
    <div className="z-10 flex flex-col items-center bg-[#0F0F1A] px-2">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 mb-2 ${active ? 'bg-[#FFD700] border-[#FFD700] text-black' : pending ? 'bg-slate-800 border-[#FFD700] text-[#FFD700]' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>
            {active ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
        </div>
        <p className={`text-sm font-medium ${active || pending ? 'text-white' : 'text-slate-500'}`}>{label}</p>
        <p className="text-xs text-slate-500">{sub}</p>
    </div>
)

export default SecurityPanel;