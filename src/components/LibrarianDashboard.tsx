import React, { useState } from "react";
import { 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  Sparkles, 
  ChevronRight, 
  TrendingDown, 
  MoreHorizontal,
  FolderTree,
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import { Book, Reader, ActiveView } from "../types";

interface LibrarianDashboardProps {
  onNavigateToView: (view: ActiveView) => void;
  onNavigateToBook: (bookId: string) => void;
}

export default function LibrarianDashboard({ onNavigateToView, onNavigateToBook }: LibrarianDashboardProps) {
  const [timeRange, setTimeRange] = useState<"24h" | "7d" | "30d">("7d");
  const [department, setDepartment] = useState("All Departments");

  // Mock forecast books
  const forecastBooks = [
    {
      id: "book-9",
      title: "Algorithmic Ethics",
      author: "Marcus Thorne",
      subtitle: "Curriculum Update Alert",
      growth: "+150%",
      status: "High Growth",
      badgeColor: "bg-secondary/10 text-secondary border border-secondary/20",
      cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=120&auto=format&fit=crop"
    },
    {
      id: "book-10",
      title: "The Green City",
      author: "Julian Vance",
      subtitle: "Seasonal Trend",
      growth: "+12%",
      status: "Stable",
      badgeColor: "bg-amber-100 text-amber-700 border border-amber-200",
      cover: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=120&auto=format&fit=crop"
    }
  ];

  // Active Readers Mock Data
  const activeReaders: Reader[] = [
    {
      id: "reader-1",
      name: "Elena Listrova",
      initial: "EL",
      department: "Computer Science",
      status: "Good Standing",
      items: 12,
      bgClass: "bg-[#002045]/10 text-[#002045]",
      textClass: "bg-emerald-50 text-emerald-700 border border-emerald-100"
    },
    {
      id: "reader-2",
      name: "Marcus Jaye",
      initial: "MJ",
      department: "Linguistics",
      status: "1 Overdue",
      items: 4,
      bgClass: "bg-secondary/10 text-secondary",
      textClass: "bg-amber-50 text-amber-700 border border-amber-100"
    },
    {
      id: "reader-3",
      name: "Sarah Al-Farsi",
      initial: "SA",
      department: "Economics",
      status: "Good Standing",
      items: 28,
      bgClass: "bg-amber-100 text-amber-900",
      textClass: "bg-emerald-50 text-emerald-700 border border-emerald-100"
    }
  ];

  // Radar points for pentagon (Fiction, Sci-Fi, History, Art, Bio)
  const radarPoints = [
    { label: "Fiction", x: 50, y: 15 },
    { label: "Sci-Fi", x: 88, y: 40 },
    { label: "History", x: 74, y: 80 },
    { label: "Art", x: 26, y: 80 },
    { label: "Bio", x: 12, y: 40 }
  ];

  // Pentagon standard background lines (100%, 75%, 50%, 25%)
  const renderPentagonLine = (scale: number) => {
    const cx = 50, cy = 50;
    const r = 35 * scale;
    const points = [
      `${cx},${cy - r}`, // Top
      `${cx + r * Math.cos(18 * Math.PI / 180)},${cy - r * Math.sin(18 * Math.PI / 180)}`, // Right Top
      `${cx + r * Math.cos(54 * Math.PI / 180)},${cy + r * Math.sin(54 * Math.PI / 180)}`, // Right Bottom
      `${cx - r * Math.cos(54 * Math.PI / 180)},${cy + r * Math.sin(54 * Math.PI / 180)}`, // Left Bottom
      `${cx - r * Math.cos(18 * Math.PI / 180)},${cy - r * Math.sin(18 * Math.PI / 180)}`  // Left Top
    ].join(" ");
    return <polygon points={points} fill="none" stroke="#e2e8f0" strokeWidth="0.75" key={scale} />;
  };

  return (
    <div className="space-y-8">
      {/* Top Section - Title & Period Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-sans font-bold text-3xl text-primary tracking-tight">System Intelligence</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">Real-time performance metrics and ML-driven circulation forecasts.</p>
        </div>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          {[
            { id: "24h", label: "24h" },
            { id: "7d", label: "7 Days" },
            { id: "30d", label: "30 Days" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTimeRange(item.id as any)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                (item.id === "7d" && timeRange === "7d") || timeRange === item.id
                  ? "bg-white text-primary shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Stat Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Active Inventory */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-primary/5 rounded-xl text-primary">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
            <span className="text-secondary font-bold text-xs flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" /> 4.2%
            </span>
          </div>
          <p className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider mb-1">Active Inventory</p>
          <h3 className="text-2xl font-bold text-primary tracking-tight">124,592</h3>
          {/* Progress bar represent inventory utility */}
          <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-[82%]" title="82% Capacity Utillized"></div>
          </div>
        </div>

        {/* Overdue Rate */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-amber-50 rounded-xl text-amber-700">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <span className="text-[#ba1a1a] font-bold text-xs flex items-center gap-1 bg-rose-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" /> 1.8%
            </span>
          </div>
          <p className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider mb-1">Overdue Rate</p>
          <h3 className="text-2xl font-bold text-[#ba1a1a] tracking-tight">3.12%</h3>
          <p className="text-[10px] text-slate-400 font-medium italic mt-2.5">Reflects 412 unreturned items</p>
        </div>

        {/* Weekly Active Users */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-700">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="text-secondary font-bold text-xs flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" /> 12%
            </span>
          </div>
          <p className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider mb-1">Weekly Active Users</p>
          <h3 className="text-2xl font-bold text-primary tracking-tight">12,840</h3>
          
          <div className="flex -space-x-1.5 mt-4">
            <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAat9BRGaf1tXSeyAhjXgTXLee79_rKM9MeTm3puOhJq4NcwAzEX130gVyWQuT8VcEctmcxjc5q9pHPCh9NwrhB4jGOkZRvlugJnA7ikpKnM-vLwKN40KNn-gnyyOTxNxji8I-81v2GuHdh4PyQqv-9rQaNfArDWbSoeWiDj3oEgmECGr4brleNREdo73SgYVnT_U9oAXKvkk5W3y29AZfbVBnsHBJM0gFLm4rrzpU2xKHuvbpEO40g8L1fJnSfid07Lts0r_729ryM" alt="student avatar" />
            <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQGGShtSqR1Fnv5RRH9U__I8fwO_aaK9LkLFjr91_FmDoG3FBlYswnkZiCDFHc9fiVe9m9GS6peC0sj__Blt4JX-ecRq_68zPNLYlbqT8byOwcLuG4CCMWIQjk2PoL6-sCtb0UGMoUfxfZg-IlEFRZ_-GDv5WH8Scm-th-jt9p-qmetzLOEJZk1YpmaNWrV8pMueUFcIKgZq2S1orlLGIOkSMnkS0XSW_0W0n_H79iAAa4Zu1ysoU5uRxKnai0xjDSZFIo7fhYrx9e" alt="student avatar" />
            <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[9px] font-bold text-slate-500">+84</div>
          </div>
        </div>

        {/* AI Recommendation Alert */}
        <div className="ai-insight-card p-6 rounded-2xl shadow-[0_8px_24px_rgba(60,221,199,0.08)] relative overflow-hidden bg-white">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-secondary/10 rounded-xl text-secondary">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <p className="text-slate-500 font-semibold text-[11px] uppercase tracking-wider mb-1">AI Recommendation</p>
            <h3 className="text-2xl font-bold text-primary tracking-tight">Restock Advised</h3>
            <p className="text-xs text-slate-500 leading-relaxed mt-2">
              Demand for <span className="font-bold text-slate-800 bg-secondary/5 px-1 py-0.5 rounded">Neural Networks</span> predicted to rise 40% next month.
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 text-secondary/5 pointer-events-none">
            <span className="material-symbols-outlined text-[100px] leading-none">auto_awesome</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Borrowing Trends (8 columns on large) */}
        <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.01)] flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h4 className="font-sans font-bold text-lg text-[#002045] tracking-tight">Borrowing Trends</h4>
              <p className="text-xs text-slate-400 font-medium">Staff circulation volume vs. automated renewals</p>
            </div>
            <select 
              value={department} 
              onChange={(e) => setDepartment(e.target.value)}
              className="bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold px-4 py-2.5 text-slate-600 outline-none focus:ring-2 focus:ring-secondary/20"
            >
              <option>All Departments</option>
              <option>Social Sciences</option>
              <option>STEM</option>
              <option>Humanities</option>
            </select>
          </div>

          {/* SVG Bar Chart representing trends */}
          <div className="flex-1 min-h-[250px] relative flex flex-col justify-between pt-4">
            {/* Background grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between py-2 text-[10px] text-slate-400 font-medium pointer-events-none">
              <div className="w-full flex items-center gap-2"><span className="w-6 text-right">10k</span><div className="flex-1 border-t border-dashed border-slate-100"></div></div>
              <div className="w-full flex items-center gap-2"><span className="w-6 text-right">7.5k</span><div className="flex-1 border-t border-dashed border-slate-100"></div></div>
              <div className="w-full flex items-center gap-2"><span className="w-6 text-right">5k</span><div className="flex-1 border-t border-dashed border-slate-100"></div></div>
              <div className="w-full flex items-center gap-2"><span className="w-6 text-right">2.5k</span><div className="flex-1 border-t border-dashed border-slate-100"></div></div>
              <div className="w-full flex items-center gap-2"><span className="w-6 text-right">0</span><div className="flex-1 border-t border-slate-100"></div></div>
            </div>

            {/* Bars container */}
            <div className="h-full flex items-end justify-around pl-8 pr-2 relative z-10 pb-4">
              {[
                { label: "Mon", height: "45%", value: "4,520", active: false },
                { label: "Tue", height: "62%", value: "6,200", active: false },
                { label: "Wed", height: "78%", value: "7,810", active: false },
                { label: "Thu", height: "55%", value: "5,500", active: false },
                { label: "Fri", height: "92%", value: "9,201", active: true },
                { label: "Sat", height: "70%", value: "7,020", active: false },
                { label: "Sun", height: "85%", value: "8,510", active: false },
              ].map((bar, idx) => (
                <div key={idx} className="flex flex-col items-center group relative w-10">
                  {/* Tooltip on hover */}
                  <div className="absolute -top-12 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                    {bar.value}
                  </div>
                  
                  {/* Actual Bar bar */}
                  <div 
                    style={{ height: bar.height }}
                    className={`w-8 rounded-t-lg transition-all duration-300 cursor-pointer ${
                      bar.active 
                        ? "bg-secondary shadow-md shadow-secondary/20 hover:brightness-110" 
                        : "bg-slate-200 group-hover:bg-slate-300"
                    }`}
                  ></div>
                </div>
              ))}
            </div>

            {/* Labels under bars */}
            <div className="flex justify-around pl-8 pr-2 font-semibold text-xs text-slate-400">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span className="text-primary font-bold">Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>

        {/* Genre Popularity (4 columns on large) */}
        <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.01)] flex flex-col items-center">
          <div className="w-full mb-6 text-left">
            <h4 className="font-sans font-bold text-lg text-primary tracking-tight">Genre Popularity</h4>
            <p className="text-xs text-slate-400 font-medium">Demand index by category</p>
          </div>

          {/* Interactive Radar Visual */}
          <div className="relative w-52 h-52 flex items-center justify-center my-4">
            <svg className="w-full h-full transform -rotate-18" viewBox="0 0 100 100">
              {/* Background Concentric pentagons */}
              {renderPentagonLine(1.0)}
              {renderPentagonLine(0.75)}
              {renderPentagonLine(0.5)}
              {renderPentagonLine(0.25)}

              {/* Pentagon axis lines */}
              <line x1="50" y1="50" x2="50" y2="15" stroke="#f1f5f9" strokeWidth="0.5" />
              <line x1="50" y1="50" x2="85" y2="39" stroke="#f1f5f9" strokeWidth="0.5" />
              <line x1="50" y1="50" x2="71" y2="78" stroke="#f1f5f9" strokeWidth="0.5" />
              <line x1="50" y1="50" x2="29" y2="78" stroke="#f1f5f9" strokeWidth="0.5" />
              <line x1="50" y1="50" x2="15" y2="39" stroke="#f1f5f9" strokeWidth="0.5" />

              {/* actual indices polygon */}
              {/* Data points mapping Fiction(95%), Sci-Fi(85%), History(60%), Art(70%), Bio(50%) */}
              <polygon 
                points="50,18 80,41 62,67 35,69 28,44" 
                fill="rgba(0, 107, 95, 0.12)" 
                stroke="#006b5f" 
                strokeWidth="1.5" 
                className="transition-all duration-300"
              />
              {/* Dots */}
              <circle cx="50" cy="18" r="2" fill="#006b5f" />
              <circle cx="80" cy="41" r="2" fill="#006b5f" />
              <circle cx="62" cy="67" r="2" fill="#006b5f" />
              <circle cx="35" cy="69" r="2" fill="#006b5f" />
              <circle cx="28" cy="44" r="2" fill="#006b5f" />
            </svg>

            {/* Positioned Labels */}
            <span className="absolute top-0 font-bold text-[10px] text-slate-500 uppercase tracking-wider">Fiction</span>
            <span className="absolute right-1 top-[42%] font-bold text-[10px] text-slate-500 uppercase tracking-wider">Sci-Fi</span>
            <span className="absolute bottom-2 right-[18%] font-bold text-[10px] text-slate-500 uppercase tracking-wider">History</span>
            <span className="absolute bottom-2 left-[18%] font-bold text-[10px] text-slate-500 uppercase tracking-wider">Art</span>
            <span className="absolute left-1 top-[42%] font-bold text-[10px] text-slate-500 uppercase tracking-wider">Bio</span>
          </div>

          <div className="mt-auto w-full pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-400">Top Performing Segment</span>
            <span className="text-primary bg-primary/5 px-2.5 py-1 rounded-full font-bold">Speculative Fiction</span>
          </div>
        </div>
      </div>

      {/* Predicted Demand & Active Readers Tables */}
      <div className="grid grid-cols-12 gap-6">
        {/* Predicted Demand (Left 5 cols) */}
        <div className="col-span-12 lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.01)] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[22px]">auto_graph</span>
              </div>
              <div>
                <h4 className="font-sans font-bold text-base text-primary tracking-tight">Predicted Demand</h4>
                <p className="text-xs text-slate-400 font-medium">ML Forecasting Engine</p>
              </div>
            </div>

            {/* List of forecast books */}
            <div className="space-y-4">
              {forecastBooks.map((book) => (
                <div 
                  key={book.id}
                  onClick={() => onNavigateToBook(book.id)}
                  className="flex gap-4 p-3 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-100/30 transition-all cursor-pointer group"
                >
                  <img 
                    src={book.cover} 
                    alt={book.title} 
                    className="w-11 h-16 rounded-md object-cover shadow-sm group-hover:scale-105 transition-all"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-xs text-primary leading-tight truncate">{book.title}</p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{book.subtitle}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${book.badgeColor}`}>
                        {book.status}
                      </span>
                      <span className="text-xs text-secondary font-bold">{book.growth}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => onNavigateToView("inventory")}
            className="w-full py-3 mt-6 text-xs text-secondary font-bold bg-secondary/5 rounded-xl flex items-center justify-center gap-2 hover:bg-secondary/10 cursor-pointer active:scale-95 transition-all"
          >
            <span>View Full Forecast Report</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Active Readers (Right 7 cols) */}
        <div className="col-span-12 lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.01)]">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="font-sans font-bold text-base text-[#002045] tracking-tight">Active Readers</h4>
              <p className="text-xs text-slate-400 font-medium">Circulation activity logs by researcher</p>
            </div>
            <button className="p-1.5 hover:bg-slate-50 text-slate-400 hover:text-slate-700 rounded-lg transition-all cursor-pointer">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Readers Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  <th className="pb-3 text-left">Reader</th>
                  <th className="pb-3 text-left">Department</th>
                  <th className="pb-3 text-left">Status</th>
                  <th className="pb-3 text-right">Items</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/50">
                {activeReaders.map((reader) => (
                  <tr key={reader.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                    <td className="py-3 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${reader.bgClass} font-bold text-xs flex items-center justify-center group-hover:scale-105 transition-all`}>
                        {reader.initial}
                      </div>
                      <span className="font-bold text-xs text-primary group-hover:text-secondary transition-colors">{reader.name}</span>
                    </td>
                    <td className="py-3 text-xs text-slate-500 font-semibold">{reader.department}</td>
                    <td className="py-3 text-xs">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${reader.textClass}`}>
                        {reader.status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-bold text-xs text-primary">{reader.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
