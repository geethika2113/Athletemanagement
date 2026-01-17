
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  TrendingUp, 
  Wallet, 
  MessageCircle, 
  Menu, 
  X, 
  Bell, 
  ChevronRight,
  Plus,
  Stethoscope,
  BrainCircuit,
  Target,
  Trophy
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar
} from 'recharts';
import { AppView, PerformanceMetric, Injury, FinancialEntry, CareerMilestone } from './types';
import { INITIAL_METRICS, INITIAL_INJURIES, INITIAL_FINANCIALS, INITIAL_MILESTONES } from './mockData';
import StatCard from './components/StatCard';
import { getAIPerformanceAnalysis } from './services/geminiService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [metrics, setMetrics] = useState<PerformanceMetric[]>(INITIAL_METRICS);
  const [injuries, setInjuries] = useState<Injury[]>(INITIAL_INJURIES);
  const [financials, setFinancials] = useState<FinancialEntry[]>(INITIAL_FINANCIALS);
  const [milestones, setMilestones] = useState<CareerMilestone[]>(INITIAL_MILESTONES);
  
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setCurrentView('AI');
    const result = await getAIPerformanceAnalysis(metrics, injuries);
    setAiAnalysis(result || "No analysis available.");
    setIsAnalyzing(false);
  };

  const NavItem = ({ view, icon: Icon, label }: { view: AppView, icon: any, label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        currentView === view 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
        : 'text-gray-500 hover:bg-gray-100'
      }`}
    >
      <Icon size={20} />
      <span className="font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center space-x-3 mb-10 px-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Activity size={24} />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">AthleteElite</h1>
          </div>

          <nav className="flex-1 space-y-2">
            <NavItem view="Dashboard" icon={LayoutDashboard} label="Performance" />
            <NavItem view="Injuries" icon={Stethoscope} label="Injury Tracker" />
            <NavItem view="Career" icon={Target} label="Career Path" />
            <NavItem view="Financial" icon={Wallet} label="Financials" />
            <NavItem view="AI" icon={BrainCircuit} label="AI Insights" />
          </nav>

          <div className="mt-auto pt-6 border-t border-gray-100">
            <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-xl">
              <img src="https://picsum.photos/seed/athlete/100/100" className="w-10 h-10 rounded-full border-2 border-white" alt="Profile" />
              <div>
                <p className="text-sm font-bold text-gray-900">Alex Thompson</p>
                <p className="text-xs text-gray-500">Pro Sprinter</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 shrink-0">
          <div className="flex items-center space-x-4">
            <button onClick={toggleSidebar} className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-bold text-gray-800">{currentView}</h2>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button 
              onClick={runAnalysis}
              className="hidden md:flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors shadow-sm"
            >
              <BrainCircuit size={18} />
              <span>Smart Analysis</span>
            </button>
          </div>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          {currentView === 'Dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="Avg. Top Speed" value={31.2} unit="km/h" trend="up" icon={<TrendingUp size={20} />} color="blue" />
                <StatCard label="Stamina Score" value={90} unit="/100" trend="up" icon={<Activity size={20} />} color="green" />
                <StatCard label="Agility Rating" value={85} unit="/100" trend="up" icon={<ChevronRight size={20} />} color="amber" />
                <StatCard label="Recovery Level" value={88} unit="%" trend="down" icon={<Stethoscope size={20} />} color="indigo" />
              </div>

              {/* Performance Chart */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-gray-800 text-lg">Performance Trends</h3>
                  <select className="bg-gray-50 border-none text-sm font-medium rounded-lg px-3 py-1 text-gray-500">
                    <option>Last 6 Months</option>
                    <option>Last Year</option>
                  </select>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={metrics}>
                      <defs>
                        <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      />
                      <Area type="monotone" dataKey="speed" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSpeed)" />
                      <Area type="monotone" dataKey="stamina" stroke="#10b981" strokeWidth={3} fillOpacity={0} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Injuries */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-800 text-lg">Health Status</h3>
                    <button onClick={() => setCurrentView('Injuries')} className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
                  </div>
                  <div className="space-y-4">
                    {injuries.map(injury => (
                      <div key={injury.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${injury.status === 'Recovering' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>
                            <Stethoscope size={20} />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 text-sm">{injury.type}</p>
                            <p className="text-xs text-gray-500">{injury.dateOccurred}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          injury.status === 'Recovering' ? 'bg-amber-500 text-white' : 'bg-green-500 text-white'
                        }`}>
                          {injury.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Career Goals */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-800 text-lg">Next Milestones</h3>
                    <button onClick={() => setCurrentView('Career')} className="text-blue-600 text-sm font-semibold hover:underline">Manage Goals</button>
                  </div>
                  <div className="space-y-4">
                    {milestones.filter(m => !m.completed).map(goal => (
                      <div key={goal.id} className="group relative p-4 border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50/30 transition-all">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-bold text-gray-800">{goal.title}</p>
                            <p className="text-xs text-gray-500 flex items-center mt-1">
                              <Target size={12} className="mr-1" />
                              Target: {goal.targetDate}
                            </p>
                          </div>
                          <div className="p-1 rounded bg-blue-100 text-blue-600">
                            <Trophy size={16} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentView === 'Injuries' && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Injury History & Rehab</h3>
                  <p className="text-gray-500">Track recovery protocols and medical clearances</p>
                </div>
                <button className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-red-700">
                  <Plus size={20} />
                  <span>Report New Injury</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {injuries.map(injury => (
                  <div key={injury.id} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                    <div className="flex justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        injury.status === 'Active' ? 'bg-red-100 text-red-600' :
                        injury.status === 'Recovering' ? 'bg-amber-100 text-amber-600' :
                        'bg-green-100 text-green-600'
                      }`}>
                        {injury.status}
                      </span>
                      <span className="text-sm text-gray-400 font-medium">{injury.dateOccurred}</span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{injury.type}</h4>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{injury.notes}</p>
                    <div className="space-y-2">
                      <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Rehab Plan</h5>
                      {injury.rehabPlan.map((step, idx) => (
                        <div key={idx} className="flex items-center space-x-3 text-sm text-gray-700 bg-gray-50 p-2 rounded-lg">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-[10px] text-blue-600 font-bold">
                            {idx + 1}
                          </div>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentView === 'Career' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 max-w-4xl">
               <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Career Roadmap</h3>
                  <p className="text-gray-500">Long-term development and milestone tracking</p>
                </div>
              </div>

              <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-600 before:via-blue-300 before:to-gray-100">
                {milestones.map((milestone, index) => (
                  <div key={milestone.id} className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}>
                    {/* Icon */}
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-blue-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      {milestone.completed ? <Trophy size={18} /> : <Target size={18} />}
                    </div>
                    {/* Content */}
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-gray-100 bg-white shadow-sm hover:border-blue-200 transition-colors">
                      <div className="flex items-center justify-between space-x-2 mb-1">
                        <div className="font-bold text-gray-800">{milestone.title}</div>
                        <time className="font-mono text-xs font-bold text-blue-600">{milestone.targetDate}</time>
                      </div>
                      <div className="text-gray-500 text-sm">Category: {milestone.category}</div>
                      {milestone.completed && (
                        <div className="mt-2 text-green-600 text-xs font-bold flex items-center">
                          <Plus size={12} className="mr-1 rotate-45" /> Achievement Unlocked
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentView === 'Financial' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-bold text-gray-800">Cashflow Overview</h3>
                    <div className="flex space-x-2">
                      <div className="flex items-center space-x-1">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-xs text-gray-500 font-medium">Income</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-xs text-gray-500 font-medium">Expense</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: 'Jan', income: 5000, expense: 450 },
                        { name: 'Feb', income: 2500, expense: 1200 },
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-xl flex flex-col justify-between">
                  <div>
                    <h4 className="text-indigo-100 font-medium mb-1">Current Balance</h4>
                    <p className="text-4xl font-bold">$5,850.00</p>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/10 p-3 rounded-xl flex items-center justify-between">
                      <span className="text-sm font-medium">Sponsorships</span>
                      <span className="font-bold">+$5,000</span>
                    </div>
                    <div className="bg-white/10 p-3 rounded-xl flex items-center justify-between">
                      <span className="text-sm font-medium">Monthly Burn</span>
                      <span className="font-bold">-$1,650</span>
                    </div>
                    <button className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl shadow-lg hover:bg-indigo-50 transition-colors">
                      Withdraw Funds
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-bold text-gray-800">Transaction History</h3>
                  <button className="text-blue-600 text-sm font-bold flex items-center">
                    Filter <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
                <table className="w-full text-left">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {financials.map(tx => (
                      <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-600">{tx.date}</td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-bold text-gray-800">{tx.category}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight ${
                            tx.type === 'Income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                          }`}>
                            {tx.type}
                          </span>
                        </td>
                        <td className={`px-6 py-4 text-sm font-bold text-right ${
                          tx.type === 'Income' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {tx.type === 'Income' ? '+' : '-'}${tx.amount.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {currentView === 'AI' && (
            <div className="space-y-6 animate-in zoom-in-95 duration-500 max-w-5xl mx-auto">
              <div className="bg-gradient-to-br from-indigo-700 to-blue-600 rounded-3xl p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-400/20 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-10">
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shrink-0 animate-pulse">
                    <BrainCircuit size={48} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold mb-4 tracking-tight">AI Athlete Intelligence</h3>
                    <p className="text-indigo-100 text-lg leading-relaxed max-w-2xl">
                      Synthesizing biometric data, performance metrics, and health records to provide hyper-personalized training optimizations.
                    </p>
                    {!aiAnalysis && !isAnalyzing && (
                      <button 
                        onClick={runAnalysis}
                        className="mt-8 bg-white text-indigo-700 font-bold px-8 py-3 rounded-xl shadow-xl hover:scale-105 transition-transform"
                      >
                        Launch New Analysis
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {isAnalyzing ? (
                <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm flex flex-col items-center justify-center space-y-6">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                    <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce [animation-delay:-.5s]"></div>
                  </div>
                  <p className="text-gray-500 font-semibold animate-pulse">Our AI is crunching your performance data...</p>
                </div>
              ) : aiAnalysis ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                      <TrendingUp size={24} className="mr-3 text-indigo-600" />
                      Detailed Report
                    </h4>
                    <div className="prose prose-indigo max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {aiAnalysis}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                      <h4 className="text-lg font-bold text-gray-900 mb-4">Risk Factors</h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                          <p className="text-red-700 font-bold text-sm mb-1 uppercase tracking-wider">Overload Alert</p>
                          <p className="text-red-600 text-sm">Sprint intensity up 15% - Recovery time stagnated.</p>
                        </div>
                        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                          <p className="text-amber-700 font-bold text-sm mb-1 uppercase tracking-wider">Hydration Monitor</p>
                          <p className="text-amber-600 text-sm">Sleep cycle consistency dropped slightly this week.</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-indigo-50 rounded-3xl p-8 border border-indigo-100">
                        <h4 className="text-lg font-bold text-indigo-900 mb-4">Coach Chat</h4>
                        <p className="text-indigo-700 text-sm mb-6">Need clarification on these results? Send them to Coach Marcus.</p>
                        <button className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white font-bold py-3 rounded-2xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                          <MessageCircle size={18} />
                          <span>Contact Support Team</span>
                        </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
