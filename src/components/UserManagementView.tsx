import React, { useState } from "react";
import { Users, AlertTriangle, ShieldCheck, UserPlus, CreditCard, Mail } from "lucide-react";

export default function UserManagementView() {
  const [users, setUsers] = useState([
    { id: "user-1", name: "Elena Listrova", dept: "Computer Science", fines: "$0.00", status: "Good Standing", email: "elena.listrova@university.edu" },
    { id: "user-2", name: "Marcus Jaye", dept: "Linguistics", fines: "$15.50", status: "Fines Outstanding", email: "marcus.jaye@university.edu" },
    { id: "user-3", name: "Sarah Al-Farsi", dept: "Economics", fines: "$0.00", status: "Good Standing", email: "sarah.alfarsi@university.edu" },
    { id: "user-4", name: "Alex Johnson", dept: "Research Fellow", fines: "$5.00", status: "Warning Issued", email: "alex.johnson@university.edu" }
  ]);

  const handleClearFines = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, fines: "$0.00", status: "Good Standing" as const } : u));
    alert("Fines successfully cleared and reader account returned to Good Standing.");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Good Standing":
        return "bg-emerald-50 text-emerald-700 border border-emerald-100";
      case "Fines Outstanding":
        return "bg-[#ba1a1a]/5 text-[#ba1a1a] border border-[#ba1a1a]/10";
      case "Warning Issued":
        return "bg-amber-50 text-amber-700 border border-amber-100";
      default:
        return "bg-slate-50 text-slate-500";
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-sans font-bold text-3xl text-primary tracking-tight">Researcher & Faculty Profiles</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">Manage credential clearances, warning indicators, and academic standing accounts.</p>
        </div>
        <button 
          onClick={() => alert("Simulated adding user profile flow.")}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#002045] text-white rounded-lg font-bold text-xs hover:bg-opacity-95 cursor-pointer active:scale-95 transition-all w-max"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add New Fellow</span>
        </button>
      </div>

      {/* KPI summaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary/5 text-primary rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">Total Registered Fellows</p>
            <h3 className="text-2xl font-bold text-primary mt-1">1,248</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-700 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">Pending Warnings</p>
            <h3 className="text-2xl font-bold text-amber-700 mt-1">14</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">Active Clearances</p>
            <h3 className="text-2xl font-bold text-primary mt-1">98.8%</h3>
          </div>
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[11px] text-slate-400 uppercase tracking-wider font-bold">
                <th className="px-6 py-4">Researcher Name</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">University Email</th>
                <th className="px-6 py-4 text-right">Outstanding Fines</th>
                <th className="px-6 py-4">Clearance Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-xs text-primary">{user.name}</td>
                  <td className="px-6 py-4 text-xs font-semibold text-slate-500">{user.dept}</td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-400">{user.email}</td>
                  <td className="px-6 py-4 text-right font-bold text-xs text-primary">{user.fines}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${getStatusBadge(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {user.fines !== "$0.00" && (
                        <button 
                          onClick={() => handleClearFines(user.id)}
                          className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-[10px] font-bold hover:bg-emerald-100 cursor-pointer flex items-center gap-1"
                        >
                          <CreditCard className="w-3 h-3" />
                          <span>Clear Fines</span>
                        </button>
                      )}
                      <button 
                        onClick={() => alert(`Email notification sent to ${user.email}`)}
                        className="p-1 text-slate-400 hover:text-primary transition-colors cursor-pointer"
                        title="Message Fellow"
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
