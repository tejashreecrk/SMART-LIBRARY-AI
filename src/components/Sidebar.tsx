import React from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  Bookmark, 
  BarChart3, 
  Boxes, 
  Users, 
  Settings, 
  HelpCircle, 
  Sparkles,
  RefreshCw,
  GraduationCap,
  Library
} from "lucide-react";
import { ActiveView, UserRole } from "../types";

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  role: UserRole;
  toggleRole: () => void;
  onOpenChat: () => void;
}

export default function Sidebar({ 
  activeView, 
  setActiveView, 
  role, 
  toggleRole,
  onOpenChat 
}: SidebarProps) {
  
  const navItems = [
    { id: "dashboard" as ActiveView, label: role === "Librarian" ? "Dashboard" : "Student Board", icon: LayoutDashboard },
    { id: "browse" as ActiveView, label: "Browse Books", icon: BookOpen },
    { id: "my-library" as ActiveView, label: role === "Librarian" ? "My Library" : "Reading Log", icon: Bookmark },
    { id: "analytics" as ActiveView, label: "Analytics", icon: BarChart3 },
    { id: "inventory" as ActiveView, label: "Inventory", icon: Boxes },
    { id: "user-management" as ActiveView, label: "User Management", icon: Users },
  ];

  return (
    <aside className="fixed top-0 left-0 w-[280px] h-screen bg-white border-r border-slate-100 flex flex-col py-6 px-4 z-50 shadow-[0_4px_12px_rgba(0,32,69,0.02)]">
      {/* Brand Header */}
      <div className="mb-8 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#002045] rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-[24px]">auto_stories</span>
          </div>
          <div>
            <h1 className="font-sans font-bold text-lg text-primary tracking-tight leading-none">SmartLibrary AI</h1>
            <p className="text-[11px] text-slate-400 font-medium tracking-wide uppercase mt-1">Academic Excellence</p>
          </div>
        </div>
      </div>

      {/* Role Toggle Switcher */}
      <div className="mb-6 px-2">
        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${role === "Librarian" ? "bg-primary/5 text-primary" : "bg-secondary/5 text-secondary"}`}>
              {role === "Librarian" ? (
                <Library className="w-4 h-4" />
              ) : (
                <GraduationCap className="w-4 h-4" />
              )}
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400 leading-none">Perspective</p>
              <p className="text-xs font-semibold text-slate-700 mt-1">{role === "Librarian" ? "Dr. Julian Vane" : "Alex Johnson"}</p>
            </div>
          </div>
          <button 
            onClick={toggleRole}
            title="Switch Workspace View"
            className="p-1.5 hover:bg-slate-200/60 rounded-lg text-slate-400 hover:text-slate-700 transition-all flex items-center justify-center cursor-pointer active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-pulse" />
          </button>
        </div>
      </div>

      {/* Primary Navigation */}
      <nav className="flex-1 space-y-1.5 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "border-l-4 border-secondary bg-primary/5 text-primary font-bold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-secondary" : "text-slate-400"}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions Area */}
      <div className="pt-4 border-t border-slate-100 space-y-2 px-2">
        {/* Interactive Ask AI Assistant Trigger */}
        <button 
          onClick={onOpenChat}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-secondary to-primary text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-secondary/15 hover:opacity-95 active:scale-95 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Ask AI Assistant</span>
        </button>

        <button 
          onClick={() => alert("Settings panel and configuration options will display here.")}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-slate-800 text-xs font-medium transition-all text-left cursor-pointer"
        >
          <Settings className="w-4 h-4 text-slate-400" />
          <span>Settings</span>
        </button>

        <button 
          onClick={() => alert("Welcome to the Help Center. You can message the AI assistant below for instant guidelines.")}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-slate-800 text-xs font-medium transition-all text-left cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 text-slate-400" />
          <span>Help Center</span>
        </button>
      </div>
    </aside>
  );
}
