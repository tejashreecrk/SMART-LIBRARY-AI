import React, { useState, useEffect, useRef } from "react";
import { 
  Flame, 
  PlayCircle, 
  Sparkles, 
  BookmarkCheck, 
  Clock, 
  AlertTriangle, 
  ArrowRight,
  MoreVertical,
  CheckCircle2,
  Calendar,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";
import { Book, Message, ActiveView } from "../types";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";

const readingData = [
  { day: "Mon", pages: 28 },
  { day: "Tue", pages: 45 },
  { day: "Wed", pages: 12 },
  { day: "Thu", pages: 58 },
  { day: "Fri", pages: 30 },
  { day: "Sat", pages: 72 },
  { day: "Sun", pages: 40 },
];

interface StudentDashboardProps {
  onNavigateToView: (view: ActiveView) => void;
  onNavigateToBook: (bookId: string) => void;
  onBookReserve: (bookTitle: string) => void;
}

export default function StudentDashboard({ 
  onNavigateToView, 
  onNavigateToBook,
  onBookReserve
}: StudentDashboardProps) {

  // Study Timer states
  const [timerMode, setTimerMode] = useState<"pomodoro" | "stopwatch">("pomodoro");
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [pomodoroTimeLeft, setPomodoroTimeLeft] = useState(25 * 60);
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [selectedPomoLength, setSelectedPomoLength] = useState<25 | 50 | 15>(25);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        if (timerMode === "pomodoro") {
          setPomodoroTimeLeft((prev) => {
            if (prev <= 1) {
              if (timerRef.current) clearInterval(timerRef.current);
              setIsTimerRunning(false);
              alert("🎉 Pomodoro Session Completed! Take a deep breath and rest.");
              return selectedPomoLength * 60;
            }
            return prev - 1;
          });
        } else {
          setStopwatchTime((prev) => prev + 1);
        }
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isTimerRunning, timerMode, selectedPomoLength]);

  const handleSetPomoLength = (minutes: 25 | 50 | 15) => {
    setIsTimerRunning(false);
    setSelectedPomoLength(minutes);
    setPomodoroTimeLeft(minutes * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Notification lists matching Screen 3
  const notifications = [
    {
      id: "notif-1",
      title: "Book Reserved",
      description: '"Silicon Morality" is now available for pickup at the main desk.',
      time: "2 hours ago",
      icon: BookmarkCheck,
      iconClass: "bg-[#006b5f]/10 text-[#006b5f]",
    },
    {
      id: "notif-2",
      title: "Renewal Deadline",
      description: '"The Silent Echo" is due in 24 hours. Would you like to extend?',
      time: "5 hours ago",
      icon: Clock,
      iconClass: "bg-amber-100 text-amber-700",
      actions: ["Renew", "Dismiss"]
    },
    {
      id: "notif-3",
      title: "AI Insight Ready",
      description: "SmartLibrary AI synthesized a new reading list based on your recent activity.",
      time: "Yesterday",
      icon: Sparkles,
      iconClass: "bg-[#002045]/5 text-[#002045]"
    },
    {
      id: "notif-4",
      title: "Library Update",
      description: "The North Wing study area will be closed for maintenance tomorrow.",
      time: "2 days ago",
      icon: AlertTriangle,
      iconClass: "bg-rose-100 text-rose-700"
    }
  ];

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Left Column (8 cols): Reading Progress & Recommendations */}
      <div className="col-span-12 lg:col-span-8 space-y-8">
        
        {/* Welcome Header */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.01)]">
          <div>
            <h2 className="font-sans font-bold text-2xl text-primary tracking-tight">Welcome back, Alex.</h2>
            <p className="text-sm text-slate-500 font-medium leading-relaxed mt-2 max-w-xl">
              Your AI librarian has synthesized 4 new research papers relevant to your current thesis on{" "}
              <span className="text-secondary font-bold underline decoration-2 underline-offset-4 cursor-pointer" onClick={() => onNavigateToView("browse")}>
                Quantum Ethics
              </span>.
            </p>
          </div>

          {/* Reading Streak Tracker */}
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-4 shadow-sm w-full md:w-auto">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Reading Streak</span>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-2xl font-bold text-primary">14</span>
                <Flame className="w-5 h-5 text-secondary fill-secondary animate-pulse" />
              </div>
            </div>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((day) => (
                <div key={day} className="w-3.5 h-5 bg-secondary rounded-sm" title="Completed Day" />
              ))}
              <div className="w-3.5 h-5 bg-secondary/40 rounded-sm animate-pulse" title="Today's Reading Active" />
              <div className="w-3.5 h-5 bg-slate-200 rounded-sm" title="Day Pending" />
              <div className="w-3.5 h-5 bg-slate-200 rounded-sm" title="Day Pending" />
            </div>
          </div>
        </section>

        {/* Reading Now Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-sans font-bold text-lg text-primary tracking-tight">Reading Now</h3>
            <button 
              onClick={() => onNavigateToView("browse")}
              className="text-secondary font-bold text-xs hover:underline cursor-pointer"
            >
              View All Library
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Book Card 1 */}
            <div 
              onClick={() => onNavigateToBook("book-5")}
              className="bg-white border border-slate-100 rounded-2xl p-4 flex gap-4 shadow-sm hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="w-20 h-28 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 relative">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all" 
                  src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=120&auto=format&fit=crop" 
                  alt="Quantum Ethics Cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <PlayCircle className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all" />
                </div>
              </div>
              <div className="flex flex-col justify-between flex-1 py-1">
                <div>
                  <h4 className="font-bold text-sm text-primary line-clamp-1 group-hover:text-secondary transition-colors">Quantum Ethics: A Guide</h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Dr. Elena Sterling</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>72% complete</span>
                    <span className="text-primary">128 / 180 pages</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full rounded-full" style={{ width: "72%" }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Card 2 */}
            <div 
              onClick={() => onNavigateToBook("book-2")}
              className="bg-white border border-slate-100 rounded-2xl p-4 flex gap-4 shadow-sm hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="w-20 h-28 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 relative">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all" 
                  src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=120&auto=format&fit=crop" 
                  alt="Cognitive Patterns Cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <PlayCircle className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all" />
                </div>
              </div>
              <div className="flex flex-col justify-between flex-1 py-1">
                <div>
                  <h4 className="font-bold text-sm text-primary line-clamp-1 group-hover:text-secondary transition-colors">Cognitive Patterns</h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Dr. Aris Thorne</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>34% complete</span>
                    <span className="text-primary">92 / 270 pages</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full rounded-full" style={{ width: "34%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Weekly Reading Activity Trend Section */}
        <section className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-sans font-bold text-base text-primary tracking-tight">Weekly Reading Activity</h3>
              <p className="text-xs text-slate-400 font-medium">Daily pages read over the last 7 days</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Daily Target Met: 5/7 Days</span>
            </div>
          </div>

          <div className="h-56 w-full pr-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={readingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPages" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#006b5f" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#006b5f" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="day" 
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    borderRadius: '12px', 
                    border: '1px solid #f1f5f9', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)' 
                  }}
                  labelStyle={{ fontWeight: 'bold', color: '#002045', fontSize: '12px' }}
                  itemStyle={{ color: '#006b5f', fontWeight: 'bold', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="pages" 
                  stroke="#006b5f" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#colorPages)" 
                  name="Pages Read"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* AI Pick for You Recommendations */}
        <section className="pt-2">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-sans font-bold text-lg text-primary tracking-tight">AI Pick for You</h3>
            <span className="px-2 py-0.5 bg-secondary/15 text-secondary font-bold text-[10px] rounded flex items-center gap-1 border border-secondary/20">
              <Sparkles className="w-3 h-3 text-secondary" />
              <span>Recommended</span>
            </span>
          </div>

          <div className="relative group">
            <div className="glass-card border-l-4 border-secondary border border-slate-100 rounded-2xl p-6 flex flex-col md:flex-row gap-6 ai-glow overflow-hidden">
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-secondary/5 rounded-full blur-3xl"></div>
              
              <div className="w-36 h-48 bg-slate-100 shadow-lg rounded-xl flex-shrink-0 overflow-hidden transform -rotate-1 group-hover:rotate-0 transition-transform duration-500 cursor-pointer" onClick={() => onNavigateToBook("book-4")}>
                <img 
                  className="w-full h-full object-cover" 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=200&auto=format&fit=crop" 
                  alt="Foundations of Neural Governance cover"
                />
              </div>

              <div className="flex-1 space-y-4 relative z-10">
                <div className="space-y-1">
                  <h4 className="font-sans font-bold text-lg text-primary">Foundations of Neural Governance</h4>
                  <p className="text-xs text-slate-500 font-semibold">Marcus Thorne • 2026 Edition</p>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Based on your interest in <span className="font-bold text-primary bg-primary/5 px-1 rounded">Quantum Ethics</span> and{" "}
                  <span className="font-bold text-primary bg-primary/5 px-1 rounded">Collaborative Filtering</span>, this pick analyzes how neural architectures might govern future decentralized systems. 98% match for your research profile.
                </p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => onBookReserve("Foundations of Neural Governance")}
                    className="px-5 py-2 bg-[#002045] text-white font-bold text-xs rounded-lg hover:bg-opacity-95 cursor-pointer active:scale-95 transition-all"
                  >
                    Reserve Now
                  </button>
                  <button 
                    onClick={() => alert("Abstract synthesized successfully. Chapter 1 introduces neural feedback loops on decentralized consensus networks.")}
                    className="px-5 py-2 border border-[#002045] text-[#002045] font-bold text-xs rounded-lg hover:bg-[#002045]/5 cursor-pointer active:scale-95 transition-all"
                  >
                    Read Abstract
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Right Column (4 cols): Recent Notifications & Weekly Progress */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        
        {/* Active Study Companion Widget */}
        <div className="bg-[#002045] text-white rounded-2xl p-6 shadow-sm border border-slate-100/10 space-y-5 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-xl">hourglass_empty</span>
              <div>
                <h3 className="font-sans font-bold text-sm tracking-tight text-white">Study Companion</h3>
                <p className="text-[10px] text-slate-300 font-medium">Track active study duration</p>
              </div>
            </div>
            {/* Mode Switcher */}
            <div className="flex bg-slate-800/60 p-0.5 rounded-lg text-[10px] font-bold">
              <button
                onClick={() => {
                  setIsTimerRunning(false);
                  setTimerMode("pomodoro");
                }}
                className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                  timerMode === "pomodoro" ? "bg-secondary text-white shadow-xs" : "text-slate-400 hover:text-white"
                }`}
              >
                Pomodoro
              </button>
              <button
                onClick={() => {
                  setIsTimerRunning(false);
                  setTimerMode("stopwatch");
                }}
                className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                  timerMode === "stopwatch" ? "bg-secondary text-white shadow-xs" : "text-slate-400 hover:text-white"
                }`}
              >
                Stopwatch
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-2 space-y-4">
            {/* Display digits */}
            <div className="text-center">
              <div className="text-4xl font-mono font-bold tracking-widest text-secondary drop-shadow-[0_2px_8px_rgba(0,107,95,0.2)]">
                {timerMode === "pomodoro" ? formatTime(pomodoroTimeLeft) : formatTime(stopwatchTime)}
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1.5 font-mono">
                {isTimerRunning ? "🔴 Focus session active" : "⚪ Paused"}
              </p>
            </div>

            {/* Pomodoro presets */}
            {timerMode === "pomodoro" && (
              <div className="flex gap-1.5 bg-slate-800/30 p-1 rounded-lg">
                {([25, 50, 15] as const).map((mins) => (
                  <button
                    key={mins}
                    onClick={() => handleSetPomoLength(mins)}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                      selectedPomoLength === mins
                        ? "bg-secondary/25 text-secondary border border-secondary/30"
                        : "text-slate-400 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            )}

            {/* Timer Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  if (isTimerRunning && timerMode === "stopwatch") {
                    // Record study duration
                    const trackedMins = Math.round(stopwatchTime / 60);
                    if (trackedMins > 0) {
                      alert(`📊 Outstanding! You have logged ${trackedMins} minute(s) of active research.`);
                    }
                  }
                  setIsTimerRunning(!isTimerRunning);
                }}
                className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer border-0"
                title={isTimerRunning ? "Pause Study" : "Start Study"}
              >
                {isTimerRunning ? (
                  <Pause className="w-5 h-5 fill-white text-white" />
                ) : (
                  <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                )}
              </button>

              <button
                onClick={() => {
                  setIsTimerRunning(false);
                  if (timerMode === "pomodoro") {
                    setPomodoroTimeLeft(selectedPomoLength * 60);
                  } else {
                    setStopwatchTime(0);
                  }
                }}
                className="w-10 h-10 bg-slate-800 text-slate-300 rounded-full flex items-center justify-center hover:bg-slate-700 hover:text-white active:scale-95 transition-all cursor-pointer border-0"
                title="Reset Timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-sans font-bold text-base text-[#002045] tracking-tight">Recent Notifications</h3>
              <button className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-700 transition-all cursor-pointer">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            {/* Notifications Feed */}
            <div className="space-y-6">
              {notifications.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="flex gap-3.5 group cursor-pointer">
                    <div className={`w-9 h-9 rounded-full ${item.iconClass} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-all`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex-grow space-y-1">
                      <p className="font-bold text-xs text-primary leading-none">{item.title}</p>
                      <p className="text-[11px] text-slate-500 leading-normal font-medium mt-1">{item.description}</p>
                      
                      {/* Specific alert CTA actions */}
                      {item.actions && (
                        <div className="flex gap-3 pt-1">
                          <button 
                            onClick={() => alert('Renewal Extended Successfully for 7 days!')}
                            className="text-secondary font-bold text-[10px] hover:underline"
                          >
                            Renew
                          </button>
                          <button 
                            onClick={() => alert('Notification dismissed.')}
                            className="text-slate-400 font-semibold text-[10px] hover:underline"
                          >
                            Dismiss
                          </button>
                        </div>
                      )}
                      
                      <p className="text-[9px] text-slate-400 font-semibold mt-1">{item.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weekly Progress Tracker */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h4 className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-4">Your Weekly Progress</h4>
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-secondary"></div>
                <span className="flex-grow text-xs text-slate-500 font-semibold">Focus Hours</span>
                <span className="text-xs font-bold text-primary">12.5h</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                <span className="flex-grow text-xs text-slate-500 font-semibold">Books Finished</span>
                <span className="text-xs font-bold text-primary">3</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                <span className="flex-grow text-xs text-slate-500 font-semibold">AI Interactions</span>
                <span className="text-xs font-bold text-primary">48</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
