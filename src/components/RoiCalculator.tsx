import { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, Rocket, Compass, Calendar, Clock, Smile } from 'lucide-react';

export default function RoiCalculator() {
  const [teamSize, setTeamSize] = useState(15);
  const [manualHours, setManualHours] = useState(8);
  const [hourlyWage, setHourlyWage] = useState(45);
  const [automationRate, setAutomationRate] = useState(65);

  // Memoized ROI metrics
  const stats = useMemo(() => {
    const weeklyManualHoursPool = teamSize * manualHours;
    const weeklyHoursSaved = weeklyManualHoursPool * (automationRate / 100);
    const weeklyFinancialSavings = weeklyHoursSaved * hourlyWage;

    const monthlySavedHours = Math.round(weeklyHoursSaved * 4.3);
    const monthlyFinancialSavings = Math.round(weeklyFinancialSavings * 4.3);
    const annualHoursSaved = Math.round(weeklyHoursSaved * 52);
    const annualFinancialSavings = Math.round(weeklyFinancialSavings * 52);

    return {
      monthlySavedHours,
      monthlyFinancialSavings,
      annualHoursSaved,
      annualFinancialSavings,
    };
  }, [teamSize, manualHours, hourlyWage, automationRate]);

  // Generate chart data based on selected values for 6 months
  const chartData = useMemo(() => {
    return Array.from({ length: 6 }, (_, index) => {
      const month = index + 1;
      const traditionalCost = Math.round((teamSize * manualHours * hourlyWage * 4.3) * month);
      // Vortex AI saves based on the automation rate, plus a minor platform license fee
      const platformFee = 49 * (teamSize < 10 ? 1 : Math.ceil(teamSize / 5)) * month;
      const vortexCost = Math.round(traditionalCost * (1 - automationRate / 100) + platformFee);
      const moneySaved = traditionalCost - vortexCost;

      return {
        name: `Month ${month}`,
        'Manual Labor Cost': traditionalCost,
        'With Vortex AI': vortexCost,
        'Cumulative Savings': moneySaved,
      };
    });
  }, [teamSize, manualHours, hourlyWage, automationRate]);

  // Format monetary value
  const formatMoney = (v: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(v);
  };

  return (
    <div className="w-full">
      {/* Block Headline */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <span className="text-xs font-mono font-semibold tracking-widest text-[#a855f7] uppercase bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/25">
          BUSINESS QUANTIFIERS
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 tracking-tight">
          Quantify Your Returns Live
        </h2>
        <p className="text-[#94A3B8] text-sm mt-3 font-sans font-light leading-relaxed">
          SaaS landing pages shouldn't just talk. Adjust the operational parameters representing your current workforce to calculate hours saved and financial recoveries.
        </p>
      </div>

      {/* Main Calculator Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Sliders Area (Scale controls) */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-slate-950/60 p-5 md:p-6 backdrop-blur-xl flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.35)] min-h-[460px]">
          <div className="space-y-6">
            <h3 className="text-sm font-mono tracking-wider font-semibold text-slate-300 flex items-center gap-2 pb-3 border-b border-white/5 uppercase">
              <Compass className="w-4 h-4 text-purple-400" />
              Adjust Organization Scale
            </h3>

            {/* Slider 1: Team Size */}
            <div className="group">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-medium text-slate-300">Team Size (Members)</span>
                <span className="text-sm font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/10">{teamSize}</span>
              </div>
              <input 
                type="range" 
                min="3" 
                max="120" 
                value={teamSize} 
                onChange={e => setTeamSize(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none transition group-hover:bg-slate-800"
              />
              <span className="text-[10px] text-slate-500 font-mono flex justify-between mt-1">
                <span>3 units</span>
                <span>120 units</span>
              </span>
            </div>

            {/* Slider 2: Manual Work Hours */}
            <div className="group">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-medium text-slate-300">Repetitive Work (Hr/week per agent)</span>
                <span className="text-sm font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/10">{manualHours}h</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="35" 
                value={manualHours} 
                onChange={e => setManualHours(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none transition group-hover:bg-slate-800"
              />
              <span className="text-[10px] text-slate-500 font-mono flex justify-between mt-1">
                <span>1 hr/week</span>
                <span>35 hr/week</span>
              </span>
            </div>

            {/* Slider 3: Hourly Employee Rate */}
            <div className="group">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-medium text-slate-300">Hourly Wage Target (Avg USD)</span>
                <span className="text-sm font-mono font-bold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/10">${hourlyWage}/hr</span>
              </div>
              <input 
                type="range" 
                min="15" 
                max="150" 
                value={hourlyWage} 
                onChange={e => setHourlyWage(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-500 focus:outline-none transition group-hover:bg-slate-800"
              />
              <span className="text-[10px] text-slate-500 font-mono flex justify-between mt-1">
                <span>$15/hr</span>
                <span>$150/hr</span>
              </span>
            </div>

            {/* Slider 4: Scheduled Automation Target */}
            <div className="group">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-medium text-slate-300">Vortex Automation Target Rate</span>
                <span className="text-sm font-mono font-bold text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded border border-pink-500/10">{automationRate}%</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="95" 
                value={automationRate} 
                onChange={e => setAutomationRate(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-pink-500 focus:outline-none transition group-hover:bg-slate-800"
              />
              <span className="text-[10px] text-slate-500 font-mono flex justify-between mt-1">
                <span>10% coverage</span>
                <span>95% coverage</span>
              </span>
            </div>
          </div>

          <div className="p-3 bg-indigo-950/20 rounded-xl border border-indigo-500/20 mt-4 text-[11px] font-sans text-indigo-300 flex items-start gap-2">
            <Rocket className="w-4 h-4 text-indigo-300 shrink-0 mt-0.5 animate-pulse" />
            <p>
              By automating <strong className="font-semibold">{automationRate}%</strong> of workflows, your business transitions to asymmetrical operations. Scaling no longer requires lockstep head-count recruitment.
            </p>
          </div>
        </div>

        {/* Dynamic Display Area & Recharts Curve (Output dashboard) */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-slate-950/60 p-4 md:p-6 backdrop-blur-xl flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.35)] min-h-[460px]">
          
          {/* Output Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Savings card 1 */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm relative overflow-hidden group">
              <span className="text-[10px] font-mono text-slate-400 uppercase flex items-center gap-1.5 mb-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                Time Recovery
              </span>
              <div className="text-3xl font-bold font-mono text-white select-text">{stats.monthlySavedHours} hrs</div>
              <span className="text-[10px] text-indigo-300 block font-mono mt-1">MONTHLY SAVED RECURRING HOURS</span>
              
              <div className="text-[11px] text-slate-500 mt-2 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>{stats.annualHoursSaved} hrs recovered annually</span>
              </div>
            </div>

            {/* Savings card 2 */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm relative overflow-hidden group">
              <span className="text-[10px] font-mono text-slate-400 uppercase flex items-center gap-1.5 mb-1.5">
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                Capital Recovery
              </span>
              <div className="text-3xl font-bold font-mono text-emerald-400 select-text">{formatMoney(stats.monthlyFinancialSavings)}</div>
              <span className="text-[10px] text-slate-400 block font-mono mt-1">MONTHLY DOLLAR RECOVERY</span>
              
              <div className="text-[11px] text-slate-500 mt-2 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="font-semibold text-slate-300">{formatMoney(stats.annualFinancialSavings)} / year saved</span>
              </div>
            </div>
          </div>

          {/* Recharts chart block */}
          <div className="flex-1 mt-6 min-h-[180px] md:min-h-[220px] relative">
            <div className="absolute top-0 right-0 z-10 font-mono text-[9px] text-[#64748B] text-right">
              <span>Projection: Cumulative 6-Month Recoveries</span>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 25, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.3)" 
                  fontSize={10} 
                  fontFamily="monospace"
                  tickLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.3)" 
                  fontSize={9} 
                  fontFamily="monospace"
                  tickLine={false}
                  tickFormatter={(v) => `$${v/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(10, 11, 16, 0.95)', 
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(10px)'
                  }}
                  itemStyle={{ color: '#E4E6ED' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="Cumulative Savings" 
                  stroke="#a855f7" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorSavings)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Quick interactive note */}
          <div className="pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <Smile className="w-3.5 h-3.5 text-teal-400" />
              Calculations assume current parameters.
            </span>
            <span>Est. Platform ROI: ~14x to 35x</span>
          </div>

        </div>
      </div>
    </div>
  );
}
