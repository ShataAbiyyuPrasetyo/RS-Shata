import React, { useState, useEffect } from 'react';
import { TrendingUp, AlertTriangle, Activity, DollarSign, Search } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { PharmacyItem } from '../types';
import { analyzePharmacyRisk } from '../services/geminiService';

const mockFinancialData = [
  { name: '08:00', revenue: 4000, expense: 2400 },
  { name: '10:00', revenue: 3000, expense: 1398 },
  { name: '12:00', revenue: 9800, expense: 2000 },
  { name: '14:00', revenue: 3908, expense: 2780 },
  { name: '16:00', revenue: 4800, expense: 1890 },
  { name: '18:00', revenue: 3800, expense: 2390 },
  { name: '20:00', revenue: 4300, expense: 3490 },
];

const mockPharmacyData: PharmacyItem[] = [
  { id: '1', name: 'Morphine Sulfate', category: 'Controlled', stock_level: 12, reorder_point: 50, risk_score: 85 },
  { id: '2', name: 'Epinephrine', category: 'Critical', stock_level: 5, reorder_point: 20, risk_score: 92 },
  { id: '3', name: 'Propofol', category: 'Standard', stock_level: 150, reorder_point: 50, risk_score: 10 },
];

const Dashboard: React.FC = () => {
  const [aiInsight, setAiInsight] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [occupancyRate, setOccupancyRate] = useState(78);

  // Simulate real-time data fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setOccupancyRate(prev => {
        const change = Math.floor(Math.random() * 5) - 2;
        const newVal = prev + change;
        return Math.min(Math.max(newVal, 50), 100);
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleGenerateInsight = async () => {
    setLoadingAi(true);
    const result = await analyzePharmacyRisk(mockPharmacyData);
    setAiInsight(result);
    setLoadingAi(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Universal Search */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Executive Overview</h2>
          <p className="text-slate-400 text-sm">Real-time hospital operational metrics</p>
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search Patient, Asset, or GL..." 
            className="bg-[#0F0F1A] border border-slate-700 rounded-full py-2 pl-10 pr-4 text-sm w-96 focus:outline-none focus:border-[#FFD700] text-slate-300 placeholder-slate-600 transition-colors"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Bed Occupancy Rate" 
          value={`${occupancyRate}%`} 
          trend="+2.4%" 
          icon={Activity} 
          isCritical={occupancyRate > 90}
        />
        <KPICard 
          title="Real-Time Cash Flow" 
          value="$4.2M" 
          trend="+12%" 
          icon={DollarSign} 
          isGold 
        />
        <KPICard 
          title="Critical Maint. Alerts" 
          value="3" 
          trend="MRI-02 Pending" 
          icon={AlertTriangle} 
          isCritical 
        />
        <KPICard 
          title="Stock-Out Risk" 
          value="High" 
          trend="2 Critical Drugs" 
          icon={TrendingUp} 
          isCritical 
        />
      </div>

      {/* Main Content: Charts & AI */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
        {/* Financial Chart */}
        <div className="lg:col-span-2 bg-[#0F0F1A] p-6 rounded-xl border border-slate-800 relative group hover:border-slate-700 transition-colors">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">Net Revenue Stream</h3>
            <span className="text-xs px-2 py-1 rounded border border-[#FFD700] text-[#FFD700]">Live Feed</span>
          </div>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={mockFinancialData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#475569" fontSize={12} tickLine={false} />
              <YAxis stroke="#475569" fontSize={12} tickLine={false} tickFormatter={(value) => `$${value}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1A2E', borderColor: '#FFD700', borderRadius: '8px' }}
                itemStyle={{ color: '#FFD700' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#FFD700" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insight Panel */}
        <div className="bg-[#0F0F1A] p-6 rounded-xl border border-slate-800 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
             <div className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse"></div>
             <h3 className="text-lg font-semibold text-white">AI Pharmacy Analytics</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {aiInsight ? (
              <div className="text-sm text-slate-300 leading-relaxed animate-fade-in border-l-2 border-[#FFD700] pl-4">
                {aiInsight}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 text-sm">
                <p>AI model ready for analysis.</p>
              </div>
            )}
          </div>

          <button 
            onClick={handleGenerateInsight}
            disabled={loadingAi}
            className="mt-4 w-full bg-[#FFD700] hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded transition-colors disabled:opacity-50"
          >
            {loadingAi ? 'Processing Data...' : 'Analyze Stock Risk'}
          </button>
        </div>
      </div>
    </div>
  );
};

interface KPICardProps {
  title: string;
  value: string;
  trend: string;
  icon: React.ElementType;
  isGold?: boolean;
  isCritical?: boolean;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, trend, icon: Icon, isGold, isCritical }) => (
  <div className={`bg-[#0F0F1A] p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${isGold ? 'border-[#FFD700] gold-glow' : 'border-slate-800 hover:border-slate-600'}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg ${isGold ? 'bg-[#FFD700]/10' : 'bg-slate-800'}`}>
        <Icon className={`w-6 h-6 ${isGold ? 'text-[#FFD700]' : isCritical ? 'text-red-500' : 'text-slate-400'}`} />
      </div>
      {isCritical && <span className="text-[10px] font-bold uppercase tracking-wider text-red-500 bg-red-500/10 px-2 py-1 rounded">Critical</span>}
    </div>
    <h4 className="text-slate-400 text-sm font-medium mb-1">{title}</h4>
    <div className="flex items-end gap-2">
      <span className={`text-2xl font-bold ${isGold ? 'text-[#FFD700]' : 'text-white'}`}>{value}</span>
      <span className={`text-xs pb-1 ${trend.includes('+') ? 'text-emerald-400' : 'text-slate-500'}`}>{trend}</span>
    </div>
  </div>
);

export default Dashboard;