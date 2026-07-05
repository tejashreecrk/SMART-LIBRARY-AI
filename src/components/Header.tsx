import React from "react";
import { Search, Bell, BookOpen, AlertCircle } from "lucide-react";
import { UserRole, Book } from "../types";

interface HeaderProps {
  role: UserRole;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit?: (e: React.FormEvent) => void;
  notificationCount: number;
  onNotificationClick: () => void;
  books?: Book[];
  onNavigateToBook?: (bookId: string) => void;
}

export default function Header({
  role,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  notificationCount,
  onNotificationClick,
  books,
  onNavigateToBook
}: HeaderProps) {
  
  const [showDropdown, setShowDropdown] = React.useState(false);

  const suggestions = React.useMemo(() => {
    if (!searchQuery.trim() || !books) return [];
    const query = searchQuery.toLowerCase();
    return books.filter(b => 
      b.title.toLowerCase().includes(query) || 
      b.author.toLowerCase().includes(query) ||
      b.genre.toLowerCase().includes(query)
    ).slice(0, 5);
  }, [searchQuery, books]);

  const userDetails = {
    Librarian: {
      name: "Dr. Julian Vane",
      title: "Head Librarian",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2Wf9_wu4TGppQieTPRMIQnXvbw6OC5Q_-yfRvBYUCUkWs2Pj8LOq8FjDtFeEqcUHWKXzHQ3XkGFAq9k_TxVeloF0uMifBK2cIQiuC9w_eDtVke5B4I9W70Ab_yRliwrEHNnAalHIN3PvzO7rFFXgnI_12W_ZT-Kyw0oPf7vI2RiNR5gLaaQYH4qMU7UCUiDCEiFc8CeOMzaWhI4fY2VhHPB9vvReYVz5YzLT3I_KBEkoLi1Jf108XtjocZRDS3PBXVzoWvhrFTDHN"
    },
    Student: {
      name: "Alex Johnson",
      title: "Research Fellow",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeguSp2f97N4Gfi7zQldlzLTTw6BmJ96kQ2PkHM4mbN7SEu_2JhGaKJczwnOA3dKpsL5XyPa9BTyGiugvmTL1j42xogXNFvLtRyhJQTiI5FqHw6U0IThVnZU27-BkdB6Q30C5lAeFDGt5Ihy_W12B0maSMF2RDR06ed4l7xjtRc4q8GsJy9ne7oTqGfnn8myFsxcZU0VY2CSObNU21FU1n2eHaP-G8RsEnQOos0RX372aPUGn1TVyfokXbuHRPY8-gcTpGVjMHQu6I"
    }
  }[role];

  return (
    <header className="fixed top-0 right-0 w-[calc(100%-280px)] h-16 bg-white/85 backdrop-blur-md border-b border-slate-100 z-40 flex items-center justify-between px-8">
      {/* Search Bar Input */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          setShowDropdown(false);
          if (onSearchSubmit) onSearchSubmit(e);
        }}
        className="flex-1 max-w-md relative"
      >
        <div className="relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 group-focus-within:text-secondary transition-colors" />
          <input
            type="text"
            placeholder={role === "Librarian" ? "Search analytics, records, or AI insights..." : "Search across global library database..."}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-full text-sm outline-none transition-all focus:ring-2 focus:ring-secondary/20 focus:border-secondary focus:bg-white placeholder:text-slate-400"
          />
        </div>

        {/* Real-time Search Suggestions Dropdown */}
        {showDropdown && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 overflow-hidden divide-y divide-slate-50 animate-fade-in max-h-72 overflow-y-auto">
            <div className="px-4 py-2 bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span>Matching Volumes</span>
              <span className="font-mono text-[9px] text-slate-300">REAL-TIME</span>
            </div>
            {suggestions.map((book) => (
              <div
                key={book.id}
                onMouseDown={() => {
                  setSearchQuery(book.title);
                  setShowDropdown(false);
                  if (onNavigateToBook) {
                    onNavigateToBook(book.id);
                  }
                }}
                className="px-4 py-2.5 hover:bg-slate-50/80 transition-colors flex gap-3 cursor-pointer group items-center"
              >
                <img 
                  src={book.cover} 
                  alt={book.title} 
                  className="w-7 h-10 object-cover rounded shadow-xs shrink-0" 
                  referrerPolicy="no-referrer" 
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-primary truncate group-hover:text-secondary transition-colors">{book.title}</p>
                  <p className="text-[10px] text-slate-400 font-semibold truncate">By {book.author}</p>
                </div>
                <span className="text-[9px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded shrink-0 self-center">
                  {book.genre}
                </span>
              </div>
            ))}
          </div>
        )}
      </form>

      {/* Right Utility Buttons & Profile */}
      <div className="flex items-center gap-6">
        {/* Dynamic Alerts Indicator */}
        <div className="flex items-center gap-2">
          <button 
            onClick={onNotificationClick}
            className="p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-full transition-all relative cursor-pointer active:scale-95"
          >
            <Bell className="w-5 h-5" />
            {notificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#ba1a1a] rounded-full border-2 border-white"></span>
            )}
          </button>
          
          <button 
            onClick={() => alert("Circulation history & recent notes are available inside My Library / student panel.")}
            className="p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-full transition-all cursor-pointer active:scale-95"
            title="Circulation Logs"
          >
            <span className="material-symbols-outlined text-[20px] leading-none">history_edu</span>
          </button>
        </div>

        <div className="h-8 w-[1px] bg-slate-100"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-primary leading-tight">{userDetails.name}</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">{userDetails.title}</p>
          </div>
          <img 
            src={userDetails.avatar} 
            alt={userDetails.name} 
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full border-2 border-secondary/20 object-cover shadow-sm hover:scale-105 transition-all cursor-pointer"
          />
        </div>
      </div>
    </header>
  );
}
