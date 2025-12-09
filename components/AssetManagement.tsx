import React from 'react';
import { MedicalAsset } from '../types';
import { CheckCircle, AlertTriangle, XCircle, FileText } from 'lucide-react';

const mockAssets: MedicalAsset[] = [
  { asset_id: 'AST-001', asset_name: 'Siemens Magnetom Vida', asset_type: 'MRI', serial_number: 'SN-9982-XJ', acquisition_date: '2023-01-15', useful_life_years: 10, current_location_id: 'Radiology-A', status: 'Operational', book_value: 1200000 },
  { asset_id: 'AST-002', asset_name: 'Da Vinci Xi', asset_type: 'Surgical Robot', serial_number: 'SN-RBT-221', acquisition_date: '2022-11-30', useful_life_years: 7, current_location_id: 'OR-1', status: 'Maintenance Required', book_value: 2100000 },
  { asset_id: 'AST-003', asset_name: 'Philips Epiq 7', asset_type: 'Ultrasound', serial_number: 'SN-ULT-004', acquisition_date: '2024-02-10', useful_life_years: 5, current_location_id: 'Cardiology-B', status: 'Operational', book_value: 85000 },
];

const AssetManagement: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Medical Asset Registry</h2>
          <p className="text-slate-400 text-sm">Fixed Asset Module integrated with Financial Services</p>
        </div>
        <button className="bg-[#1A1A2E] border border-[#FFD700] text-[#FFD700] px-4 py-2 rounded text-sm hover:bg-[#FFD700] hover:text-black transition-colors font-medium">
          + Register New Asset
        </button>
      </div>

      <div className="bg-[#0F0F1A] rounded-xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/50 text-slate-400 text-xs uppercase tracking-wider">
              <th className="p-4 font-medium border-b border-slate-800">Asset ID</th>
              <th className="p-4 font-medium border-b border-slate-800">Name & Serial</th>
              <th className="p-4 font-medium border-b border-slate-800">Type</th>
              <th className="p-4 font-medium border-b border-slate-800">Acquisition</th>
              <th className="p-4 font-medium border-b border-slate-800">Book Value</th>
              <th className="p-4 font-medium border-b border-slate-800">Status</th>
              <th className="p-4 font-medium border-b border-slate-800">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm text-slate-300 divide-y divide-slate-800">
            {mockAssets.map((asset) => (
              <tr key={asset.asset_id} className="hover:bg-slate-800/30 transition-colors">
                <td className="p-4 font-mono text-[#FFD700]">{asset.asset_id}</td>
                <td className="p-4">
                  <div className="font-medium text-white">{asset.asset_name}</div>
                  <div className="text-xs text-slate-500 font-mono">{asset.serial_number}</div>
                </td>
                <td className="p-4">{asset.asset_type}</td>
                <td className="p-4">{asset.acquisition_date}</td>
                <td className="p-4 font-mono">${asset.book_value.toLocaleString()}</td>
                <td className="p-4">
                  <StatusBadge status={asset.status} />
                </td>
                <td className="p-4">
                   <button className="text-slate-400 hover:text-[#FFD700] transition-colors" title="View Depreciation Schedule">
                     <FileText className="w-4 h-4" />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

       <div className="bg-[#0F0F1A] p-6 rounded-xl border border-slate-800 mt-6">
        <h3 className="text-lg font-semibold text-white mb-4 border-l-4 border-[#FFD700] pl-3">Depreciation Engine Status</h3>
        <p className="text-sm text-slate-400 mb-4">
            Automated straight-line depreciation is scheduled to run on the 28th of every month. Integration with GL module is active.
        </p>
        <div className="flex gap-4">
             <div className="flex-1 bg-slate-900 p-4 rounded border border-slate-800">
                <span className="block text-xs text-slate-500 uppercase">Last Run</span>
                <span className="text-white font-mono">2023-10-28 23:59:00</span>
             </div>
             <div className="flex-1 bg-slate-900 p-4 rounded border border-slate-800">
                <span className="block text-xs text-slate-500 uppercase">Total Depreciated (YTD)</span>
                <span className="text-[#FFD700] font-mono">$4,230,000.00</span>
             </div>
        </div>
       </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  let colorClass = "bg-slate-800 text-slate-400";
  let Icon = CheckCircle;

  if (status === 'Operational') {
    colorClass = "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20";
    Icon = CheckCircle;
  } else if (status === 'Maintenance Required') {
    colorClass = "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20";
    Icon = AlertTriangle;
  } else {
    colorClass = "bg-red-500/10 text-red-500 border border-red-500/20";
    Icon = XCircle;
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium ${colorClass}`}>
      <Icon className="w-3 h-3" />
      {status}
    </span>
  );
};

export default AssetManagement;