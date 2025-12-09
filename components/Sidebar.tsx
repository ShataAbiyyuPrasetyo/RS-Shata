import React from 'react';
import { LayoutDashboard, Stethoscope, ShieldAlert, Activity, Pill, FileText } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'financials', label: 'Financials & Billing', icon: FileText },
    { id: 'assets', label: 'Medical Assets', icon: Stethoscope },
    { id: 'pharmacy', label: 'Pharmacy Inventory', icon: Pill },
    { id: 'security', label: 'Security & RBAC', icon: ShieldAlert },
  ];

  return (
    <div className="w-64 bg-[#0F0F1A] border-r border-slate-800 flex flex-col h-full fixed left-0 top-0 z-10">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <Activity className="text-[#FFD700] w-8 h-8" />
        <h1 className="text-xl font-bold tracking-wider text-white">
          MedFlow <span className="text-[#FFD700] text-sm block font-light">ENTERPRISE</span>
        </h1>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 group ${
                isActive 
                  ? 'bg-[#1A1A2E] border-l-4 border-[#FFD700] text-[#FFD700]' 
                  : 'text-slate-400 hover:bg-[#1A1A2E] hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#FFD700]' : 'text-slate-500 group-hover:text-white'}`} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 border border-[#FFD700] flex items-center justify-center text-[#FFD700] font-bold">
            JD
          </div>
          <div>
            <p className="text-sm font-semibold text-white">John Doe</p>
            <p className="text-xs text-slate-400">Chief Fin. Officer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;