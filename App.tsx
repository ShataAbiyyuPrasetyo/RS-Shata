import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AssetManagement from './components/AssetManagement';
import SecurityPanel from './components/SecurityPanel';
import FinancialBilling from './components/FinancialBilling';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'assets':
        return <AssetManagement />;
      case 'security':
        return <SecurityPanel />;
      case 'financials':
        return <FinancialBilling />;
      case 'pharmacy':
        // Reuse Dashboard for now or add placeholder, reusing Dashboard for demo flow
        return (
          <div className="text-center pt-20">
             <h2 className="text-2xl text-white">Pharmacy Module</h2>
             <p className="text-slate-400">Integrated with Dashboard AI Analytics.</p>
             <button onClick={() => setActiveTab('dashboard')} className="mt-4 text-[#FFD700] underline">Go to Dashboard</button>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-[#1A1A2E] overflow-hidden selection:bg-[#FFD700] selection:text-black">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 overflow-y-auto p-8 custom-scrollbar relative">
        {/* Background Accent Gradient */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;