import React from "react";
import { BookOpen, Bookmark, Calendar, ArrowUpRight, CheckCircle2, AlertTriangle, Clock, Download } from "lucide-react";
import { Book, UserRole } from "../types";
import { jsPDF } from "jspdf";

interface MyLibraryViewProps {
  role: UserRole;
  books: Book[];
  savedBooks: string[];
  onToggleSaveBook: (id: string) => void;
  onBookReserve: (title: string) => void;
}

export default function MyLibraryView({
  role,
  books,
  savedBooks,
  onToggleSaveBook,
  onBookReserve
}: MyLibraryViewProps) {
  
  const savedList = books.filter(b => savedBooks.includes(b.id));

  const [dailyGoal, setDailyGoal] = React.useState<number>(50);
  const [pagesReadToday, setPagesReadToday] = React.useState<number>(32);

  // Interactive state for readings
  const [readings, setReadings] = React.useState([
    {
      id: "reading-1",
      title: "The Nature of Space and Time",
      borrowedOn: "June 12, 2026",
      dueDate: "July 12, 2026",
      status: "Active",
      statusClass: "bg-emerald-50 text-emerald-700 border border-emerald-100",
      totalPages: 320,
      currentPage: 145,
    },
    {
      id: "reading-2",
      title: "Cognitive Patterns",
      borrowedOn: "June 20, 2026",
      dueDate: "July 20, 2026",
      status: "Active",
      statusClass: "bg-emerald-50 text-emerald-700 border border-emerald-100",
      totalPages: 450,
      currentPage: 90,
    },
    {
      id: "reading-3",
      title: "The Silent Echo",
      borrowedOn: "May 28, 2026",
      dueDate: "June 28, 2026",
      status: "Due Today",
      statusClass: "bg-rose-50 text-rose-700 border border-rose-100",
      totalPages: 280,
      currentPage: 280,
    }
  ]);

  const handleUpdatePage = (readingId: string, page: number) => {
    setReadings(prev => prev.map(r => {
      if (r.id === readingId) {
        const validatedPage = Math.max(0, Math.min(page, r.totalPages));
        return {
          ...r,
          currentPage: validatedPage
        };
      }
      return r;
    }));
  };

  const totalPagesRead = readings.reduce((sum, r) => sum + r.currentPage, 0) + 1327;

  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF();
      
      // Header Banner
      doc.setFillColor(0, 32, 69); // #002045 primary
      doc.rect(0, 0, 210, 38, "F");
      
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.text("SMART ACADEMIC LIBRARY", 15, 16);
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text("Personal Research Portfolio & Reading Log", 15, 23);
      doc.text(`Student: Alex Johnson  |  Role: Research Fellow`, 15, 29);

      let y = 50;
      
      // Section 1: Active Borrowed Items
      doc.setTextColor(0, 32, 69);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("I. Active Borrowed Items", 15, y);
      
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.5);
      doc.line(15, y + 2, 195, y + 2);
      y += 10;
      
      if (readings.length === 0) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(10);
        doc.setTextColor(148, 163, 184);
        doc.text("No active borrowed items recorded.", 15, y);
        y += 10;
      } else {
        readings.forEach((item, index) => {
          doc.setTextColor(15, 23, 42); // slate-900
          doc.setFont("helvetica", "bold");
          doc.setFontSize(10);
          doc.text(`${index + 1}. ${item.title}`, 15, y);
          
          doc.setFont("helvetica", "normal");
          doc.setFontSize(9);
          doc.setTextColor(100, 116, 139); // slate-500
          const progressPercent = Math.round((item.currentPage / item.totalPages) * 100);
          doc.text(`Borrowed: ${item.borrowedOn}  |  Due Date: ${item.dueDate}  |  Reading Progress: ${progressPercent}% (${item.currentPage}/${item.totalPages} pages)`, 15, y + 5);
          y += 13;
        });
      }
      
      y += 5;
      
      // Section 2: Saved Bookmarks & Research Assets
      doc.setTextColor(0, 32, 69);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("II. Saved Bookmarks & Research Assets", 15, y);
      
      doc.setDrawColor(226, 232, 240);
      doc.line(15, y + 2, 195, y + 2);
      y += 10;
      
      if (savedList.length === 0) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(10);
        doc.setTextColor(148, 163, 184);
        doc.text("No bookmarked volumes recorded.", 15, y);
        y += 10;
      } else {
        savedList.forEach((book, index) => {
          doc.setTextColor(15, 23, 42); // slate-900
          doc.setFont("helvetica", "bold");
          doc.setFontSize(10);
          doc.text(`${index + 1}. ${book.title}`, 15, y);
          
          doc.setFont("helvetica", "normal");
          doc.setFontSize(9);
          doc.setTextColor(100, 116, 139); // slate-500
          doc.text(`Author: ${book.author}  |  Genre: ${book.genre}  |  ID: ${book.id}`, 15, y + 5);
          y += 13;
        });
      }
      
      y += 8;
      
      // Footer
      doc.setDrawColor(226, 232, 240);
      doc.line(15, y, 195, y);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(`Exported on ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()} from Smart Library Workspace.`, 15, y + 6);
      
      doc.save(`My_Reading_Portfolio_${new Date().toISOString().slice(0,10)}.pdf`);
    } catch (error) {
      console.error("PDF generation failed", error);
      alert("Failed to export PDF portfolio. Please retry.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-sans font-bold text-3xl text-primary tracking-tight">
            {role === "Librarian" ? "My Circulation Library" : "My Reading Log"}
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            {role === "Librarian" ? "Manage checkouts, pending requests, and book returns." : "Track your active thesis readings, bookmarks, and borrowing deadlines."}
          </p>
        </div>
        {role === "Student" && (
          <button 
            onClick={handleDownloadPDF}
            className="px-4 py-2 bg-secondary hover:bg-secondary/95 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer active:scale-95 shrink-0 border-0"
            title="Download personal reading list as a PDF"
          >
            <Download className="w-4 h-4 text-white" />
            <span>Download My Books</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left column (7 cols): Active Checkouts */}
        <div className="col-span-12 lg:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-lg text-primary flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-secondary" />
              <span>Active Borrowed Items</span>
            </h3>

            <div className="divide-y divide-slate-100">
              {readings.map((log) => {
                const percent = Math.round((log.currentPage / log.totalPages) * 100);
                return (
                  <div key={log.id} className="py-5 space-y-3 group">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="font-bold text-sm text-primary group-hover:text-secondary transition-colors truncate max-w-sm">
                          {log.title}
                        </h4>
                        <p className="text-xs text-slate-400 font-semibold mt-1 flex items-center gap-2">
                          <span>Borrowed: {log.borrowedOn}</span>
                          <span>•</span>
                          <span className="text-slate-500 font-bold">Due: {log.dueDate}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold ${log.statusClass}`}>
                          {log.status}
                        </span>
                        <button 
                          onClick={() => alert(`Borrow extended for "${log.title}" successfully!`)}
                          className="text-xs font-bold text-secondary hover:underline cursor-pointer"
                        >
                          Extend
                        </button>
                      </div>
                    </div>

                    {/* INTERACTIVE PROGRESS TRACKER */}
                    <div className="bg-slate-50/50 p-3.5 rounded-xl border border-slate-100 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider">Current Page:</span>
                          <input
                            type="number"
                            min="0"
                            max={log.totalPages}
                            value={log.currentPage}
                            onChange={(e) => {
                              const val = parseInt(e.target.value) || 0;
                              handleUpdatePage(log.id, val);
                            }}
                            className="w-16 text-center border border-slate-200 rounded px-1.5 py-0.5 text-xs font-bold text-primary outline-none focus:ring-1 focus:ring-secondary bg-white"
                          />
                          <span className="text-slate-400 font-semibold">of {log.totalPages}</span>
                        </div>
                        <div className="flex items-center gap-2 font-bold text-[11px] text-slate-500">
                          <span>Reading Progress:</span>
                          <span className="text-secondary bg-secondary/10 px-2 py-0.5 rounded text-xs font-extrabold min-w-[40px] text-center">
                            {percent}%
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-slate-400 font-bold font-mono">0%</span>
                        <input
                          type="range"
                          min="0"
                          max={log.totalPages}
                          value={log.currentPage}
                          onChange={(e) => {
                            const val = parseInt(e.target.value) || 0;
                            handleUpdatePage(log.id, val);
                          }}
                          className="flex-1 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-secondary"
                        />
                        <span className="text-[10px] text-slate-400 font-bold font-mono">100%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reading Statistics bento box */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#002045]/5 p-5 rounded-2xl border border-primary/10">
              <span className="material-symbols-outlined text-primary mb-2">hourglass_top</span>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Average Study Session</h4>
              <p className="text-2xl font-bold text-primary tracking-tight mt-1">2.4 Hours</p>
            </div>
            <div className="bg-secondary/5 p-5 rounded-2xl border border-secondary/10">
              <span className="material-symbols-outlined text-secondary mb-2">menu_book</span>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Pages Read</h4>
              <p className="text-2xl font-bold text-secondary tracking-tight mt-1">{totalPagesRead.toLocaleString()} pages</p>
            </div>
          </div>

          {/* Daily Page Reading Goal Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4 animate-fade-in">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">track_changes</span>
                <h3 className="font-sans font-bold text-base text-primary">Daily Page Reading Goal</h3>
              </div>
              {pagesReadToday >= dailyGoal && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg shadow-sm border border-emerald-100 animate-bounce">
                  <span className="material-symbols-outlined text-sm font-bold">emoji_events</span>
                  <span>Goal Achieved!</span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-slate-50/50 p-4 rounded-xl border border-slate-100">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Set Daily Goal (Pages):</span>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => setDailyGoal(prev => Math.max(10, prev - 5))}
                      className="w-6 h-6 border border-slate-200 rounded flex items-center justify-center text-xs font-bold hover:bg-white bg-slate-50 cursor-pointer active:scale-90 select-none transition-all"
                    >
                      -5
                    </button>
                    <input 
                      type="number" 
                      min="5" 
                      max="200" 
                      value={dailyGoal}
                      onChange={(e) => setDailyGoal(Math.max(5, parseInt(e.target.value) || 0))}
                      className="w-12 text-center border border-slate-200 rounded px-1 py-0.5 text-xs font-bold text-primary bg-white outline-none"
                    />
                    <button 
                      onClick={() => setDailyGoal(prev => Math.min(200, prev + 5))}
                      className="w-6 h-6 border border-slate-200 rounded flex items-center justify-center text-xs font-bold hover:bg-white bg-slate-50 cursor-pointer active:scale-90 select-none transition-all"
                    >
                      +5
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Read Today (Pages):</span>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => setPagesReadToday(prev => Math.max(0, prev - 5))}
                      className="w-6 h-6 border border-slate-200 rounded flex items-center justify-center text-xs font-bold hover:bg-white bg-slate-50 cursor-pointer active:scale-90 select-none transition-all"
                    >
                      -5
                    </button>
                    <input 
                      type="number" 
                      min="0" 
                      max="500" 
                      value={pagesReadToday}
                      onChange={(e) => setPagesReadToday(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-12 text-center border border-slate-200 rounded px-1 py-0.5 text-xs font-bold text-primary bg-white outline-none"
                    />
                    <button 
                      onClick={() => setPagesReadToday(prev => prev + 5)}
                      className="w-6 h-6 border border-slate-200 rounded flex items-center justify-center text-xs font-bold hover:bg-white bg-slate-50 cursor-pointer active:scale-90 select-none transition-all"
                    >
                      +5
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500">Progress Tracker:</span>
                  <span className="text-secondary">{Math.min(100, Math.round((pagesReadToday / dailyGoal) * 100))}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/50">
                  <div 
                    className="bg-secondary h-full rounded-full transition-all duration-300" 
                    style={{ width: `${Math.min(100, (pagesReadToday / dailyGoal) * 100)}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400 font-semibold text-center md:text-left mt-1">
                  {pagesReadToday >= dailyGoal 
                    ? "Fantastic! You have achieved your academic reading target for today!" 
                    : `${dailyGoal - pagesReadToday} more pages to achieve your daily research goal.`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column (5 cols): Bookmark list */}
        <div className="col-span-12 lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-sans font-bold text-lg text-primary flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-secondary" />
            <span>Bookmarks & Saved Assets</span>
          </h3>

          {savedList.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto">
                <Bookmark className="w-6 h-6" />
              </div>
              <p className="text-xs text-slate-400 font-semibold">No bookmarked volumes yet.</p>
              <p className="text-[10px] text-slate-400">Bookmark books inside Browse Books section to organize your thesis reading path.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedList.map((book) => (
                <div key={book.id} className="flex gap-4 p-3 bg-slate-50 rounded-xl hover:bg-slate-100/50 transition-colors group relative">
                  <img src={book.cover} alt={book.title} className="w-10 h-14 object-cover rounded shadow-sm" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-primary truncate">{book.title}</h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{book.author}</p>
                    <button 
                      onClick={() => onBookReserve(book.title)}
                      className="text-xs text-secondary font-bold hover:underline mt-2 flex items-center gap-1"
                    >
                      <span>Checkout Volume</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => onToggleSaveBook(book.id)}
                    className="absolute top-2 right-2 p-1 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

// Inline helper for closing
function X({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}
