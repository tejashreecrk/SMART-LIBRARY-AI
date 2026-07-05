import React from "react";
import { BarChart3, TrendingUp, Sparkles, BookOpen, UserCheck, Calendar, FileDown } from "lucide-react";

export default function AnalyticsView() {
  const analyticsKPIs = [
    { label: "Search Queries Synthesized", value: "48,204", change: "+14.8%", icon: Sparkles, iconClass: "bg-secondary/10 text-secondary" },
    { label: "Circulation Volume", value: "112,840", change: "+5.2%", icon: BookOpen, iconClass: "bg-primary/5 text-primary" },
    { label: "Average Retention Rate", value: "98.2%", change: "+0.4%", icon: UserCheck, iconClass: "bg-emerald-50 text-emerald-700" },
    { label: "AI Search Groundings", value: "12,492", change: "+24.1%", icon: BarChart3, iconClass: "bg-amber-100 text-amber-700" }
  ];

  const departmentShares = [
    { name: "Computer Science & ML", share: "38%", color: "bg-[#002045]", width: "w-[38%]" },
    { name: "Theoretical Physics", share: "27%", color: "bg-secondary", width: "w-[27%]" },
    { name: "Architecture & Structures", share: "18%", color: "bg-amber-500", width: "w-[18%]" },
    { name: "Environmental Systems", share: "17%", color: "bg-slate-400", width: "w-[17%]" }
  ];

  const handleExportForecastCSV = () => {
    const headers = "Department,Current Monthly Circulation,Forecasted Circulation (3-Month),Growth Projection,Recommended Immediate Actions\n";
    const rows = [
      `"Computer Science & ML","42,879","48,204","+14.8%","Acquire 15 new neural network and deep learning titles"`,
      `"Theoretical Physics","30,466","31,989","+5.0%","Replenish Hawking & Penrose debates physical volumes"`,
      `"Architecture & Structures","20,311","21,529","+6.0%","Re-classify 15th-century masonry layout structures"`,
      `"Environmental Systems","19,184","21,120","+10.1%","Digitize urban ecosystem balancing local material reports"`
    ].join("\n");
    
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `circulation_forecast_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert("Circulation forecast exported as CSV successfully!");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="font-sans font-bold text-3xl text-primary tracking-tight">System Analytics</h2>
        <p className="text-sm text-slate-500 font-medium mt-1">Deep analysis of research patterns, department catalog consumption, and ML queries.</p>
      </div>

      {/* KPI stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsKPIs.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2.5 rounded-xl ${kpi.iconClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-emerald-700 font-bold text-xs bg-emerald-50 px-2 py-0.5 rounded-full">
                  {kpi.change}
                </span>
              </div>
              <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider mb-1">{kpi.label}</p>
              <h3 className="text-2xl font-bold text-primary tracking-tight">{kpi.value}</h3>
            </div>
          );
        })}
      </div>

      {/* Detailed charts */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Department Usage shares */}
        <div className="col-span-12 lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h4 className="font-sans font-bold text-lg text-primary tracking-tight">Department Material Shares</h4>
            <p className="text-xs text-slate-400 font-medium">Monthly catalog allocation by researcher departments</p>
          </div>

          <div className="space-y-5">
            {departmentShares.map((dept, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span>{dept.name}</span>
                  <span className="text-primary">{dept.share}</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className={`${dept.color} h-full rounded-full ${dept.width}`} title={`${dept.name}: ${dept.share}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Semantic Search Terms Log */}
        <div className="col-span-12 lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6 flex flex-col justify-between">
          <div>
            <h4 className="font-sans font-bold text-lg text-primary tracking-tight">AI Search Trending Vectors</h4>
            <p className="text-xs text-slate-400 font-medium">Real-time semantic queries processed via Gemini</p>
          </div>

          <div className="space-y-4">
            {[
              { query: '"Sustainable architecture in Nordic climates"', requests: 412, trend: "Upward" },
              { query: '"Neural network model governance and ethics legislation"', requests: 290, trend: "Spiking (+120%)" },
              { query: '"Stephen Hawking space time equations critique"', requests: 182, trend: "Stable" },
              { query: '"Medieval cathedral geometry architectural precision"', requests: 120, trend: "Stable" }
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100/50 rounded-xl">
                <div>
                  <p className="text-xs font-semibold text-primary font-mono">{item.query}</p>
                  <p className="text-[10px] text-slate-400 mt-1 font-bold">Processed yesterday</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-primary">{item.requests} searches</p>
                  <span className="text-[9px] font-bold text-secondary bg-secondary/15 px-1.5 py-0.5 rounded uppercase tracking-wider block mt-1">
                    {item.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ML-Powered Circulation Forecast Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-sans font-bold text-lg text-primary tracking-tight">AI Circulation Forecast Model</h4>
            <p className="text-xs text-slate-400 font-medium">Predictive 3-month analysis based on terminal searches and active reservations</p>
          </div>
          <button
            onClick={handleExportForecastCSV}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#002045] text-white rounded-lg font-bold text-xs hover:bg-opacity-95 cursor-pointer active:scale-95 transition-all w-max shadow-sm"
          >
            <FileDown className="w-4 h-4 text-emerald-300" />
            <span>Export Forecast CSV</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                <th className="px-4 py-3">Academic Department</th>
                <th className="px-4 py-3 text-right">Current Circulation</th>
                <th className="px-4 py-3 text-right">3-Month Forecast</th>
                <th className="px-4 py-3 text-center">Projected Growth</th>
                <th className="px-4 py-3">Recommended Procurement Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {[
                { dept: "Computer Science & ML", current: "42,879", forecast: "48,204", growth: "+14.8%", action: "Acquire 15 new neural network titles" },
                { dept: "Theoretical Physics", current: "30,466", forecast: "31,989", growth: "+5.0%", action: "Replenish physical debating volumes" },
                { dept: "Architecture & Structures", current: "20,311", forecast: "21,529", growth: "+6.0%", action: "Re-classify Renaissance architectural assets" },
                { dept: "Environmental Systems", current: "19,184", forecast: "21,120", growth: "+10.1%", action: "Digitize urban ecosystem balancing reports" }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3.5 font-bold text-primary">{row.dept}</td>
                  <td className="px-4 py-3.5 text-right font-medium text-slate-500">{row.current}</td>
                  <td className="px-4 py-3.5 text-right font-bold text-primary">{row.forecast}</td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                      <TrendingUp className="w-3 h-3" /> {row.growth}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-500">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
