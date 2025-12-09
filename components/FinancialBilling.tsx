import React, { useState } from 'react';
import { FileText, ArrowRight, Check } from 'lucide-react';

const FinancialBilling: React.FC = () => {
  const [jsonPreview, setJsonPreview] = useState<string>('');
  const [posted, setPosted] = useState(false);

  const generatePayload = () => {
    const payload = {
      transaction_type: "PATIENT_DISCHARGE_BILL",
      patient_id: "PAT-2023-884",
      discharge_date: new Date().toISOString().split('T')[0],
      currency: "USD",
      entries: [
        {
          account_code: "1200-00", // Accounts Receivable
          description: "Total Patient Liability",
          debit: 5200.00,
          credit: 0.00
        },
        {
          account_code: "4000-10", // Room & Board Revenue
          description: "Inpatient Stay - 3 Nights",
          debit: 0.00,
          credit: 1500.00
        },
        {
          account_code: "4000-20", // Medical Supplies Revenue
          description: "Pharmaceuticals & Consumables",
          debit: 0.00,
          credit: 1200.00
        },
        {
          account_code: "4000-30", // Service Fee Revenue
          description: "Surgical Procedures",
          debit: 0.00,
          credit: 2500.00
        }
      ],
      validation_hash: "sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
    };
    setJsonPreview(JSON.stringify(payload, null, 2));
    setPosted(false);
  };

  const handlePost = () => {
    setPosted(true);
    // In a real app, this would hit POST /api/v1/financials/patient_bill_posting
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Financial & Billing Hub</h2>
          <p className="text-slate-400 text-sm">Automated GL Posting for Patient Discharge</p>
        </div>
      </div>

      <div className="bg-[#0F0F1A] border border-slate-800 rounded-xl p-8 max-w-4xl mx-auto">
         <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] p-2 rounded text-black">
                <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Simulation: Post Discharge Bill</h3>
         </div>
         
         <p className="text-slate-400 mb-8">
            This module demonstrates the <strong>Composable ERP</strong> capability. Clicking "Generate" constructs the rigorous JSON payload required by the Accounting Microservice (balanced journal entry verification).
         </p>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div>
                 <label className="block text-sm text-slate-500 mb-2">Patient ID</label>
                 <input type="text" value="PAT-2023-884" disabled className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-300 mb-4" />
                 
                 <label className="block text-sm text-slate-500 mb-2">Total Amount</label>
                 <input type="text" value="$5,200.00" disabled className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-[#FFD700] font-bold mb-6" />

                 <button 
                    onClick={generatePayload}
                    className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded border border-slate-600 transition-colors"
                 >
                    1. Generate GL Payload
                 </button>
             </div>

             <div className="relative">
                 <div className="absolute top-0 right-0 text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded-bl">JSON Preview</div>
                 <pre className="bg-[#1e1e2e] p-4 rounded-lg text-xs font-mono text-emerald-400 h-64 overflow-auto border border-slate-800 custom-scrollbar">
                     {jsonPreview || "// Awaiting Generation..."}
                 </pre>
                 
                 {jsonPreview && !posted && (
                     <button 
                        onClick={handlePost}
                        className="w-full mt-4 py-3 bg-[#FFD700] hover:bg-yellow-400 text-black font-bold rounded shadow-[0_0_15px_rgba(255,215,0,0.2)] transition-all flex items-center justify-center gap-2"
                     >
                        Post to General Ledger <ArrowRight className="w-4 h-4" />
                     </button>
                 )}

                 {posted && (
                     <div className="w-full mt-4 py-3 bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 rounded flex items-center justify-center gap-2 font-medium">
                        <Check className="w-4 h-4" /> Transaction Posted Successfully
                     </div>
                 )}
             </div>
         </div>
      </div>
    </div>
  );
};

export default FinancialBilling;