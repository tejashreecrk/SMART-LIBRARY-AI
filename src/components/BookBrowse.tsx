import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Search, 
  Star, 
  BookMarked, 
  ArrowRight, 
  Grid, 
  List, 
  Check, 
  Bookmark,
  TrendingUp,
  SlidersHorizontal,
  BookmarkCheck,
  RefreshCw,
  X
} from "lucide-react";
import { Book } from "../types";

interface BookBrowseProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  books: Book[];
  onSearchSubmit: (query: string) => Promise<void>;
  aiInsight: string;
  isSearching: boolean;
  onBookReserve: (title: string) => void;
  savedBooks: string[];
  onToggleSaveBook: (bookId: string) => void;
  onUpdateBookRating?: (bookId: string, rating: number) => void;
}

export default function BookBrowse({
  searchQuery,
  setSearchQuery,
  books,
  onSearchSubmit,
  aiInsight,
  isSearching,
  onBookReserve,
  savedBooks,
  onToggleSaveBook,
  onUpdateBookRating
}: BookBrowseProps) {

  const [selectedGenres, setSelectedGenres] = useState<string[]>(["Theoretical Physics"]);
  const [matchScoreThreshold, setMatchScoreThreshold] = useState<number>(50);
  const [selectedRating, setSelectedRating] = useState<number>(4);
  const [sortBy, setSortBy] = useState<string>("Relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [userRating, setUserRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const genres = [
    "Theoretical Physics",
    "Cognitive Science",
    "Economic History",
    "Environmental Law"
  ];

  const handleGenreToggle = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter(g => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleResetFilters = () => {
    setSelectedGenres(["Theoretical Physics"]);
    setMatchScoreThreshold(50);
    setSelectedRating(4);
    setSortBy("Relevance");
  };

  const tagPills = ["Quantum Mechanics", "Digital Ethics", "Ancient Architecture", "Neurobiology"];

  // Filter books client-side too based on genre selection and rating/match threshold
  const filteredBooks = books.filter(book => {
    // Category check
    const matchesGenre = selectedGenres.length === 0 || selectedGenres.includes(book.genre);
    // Rating check
    const matchesRating = book.rating >= selectedRating;
    // Match score check
    const matchesScore = book.matchScore === undefined || book.matchScore >= matchScoreThreshold;
    return matchesGenre && matchesRating && matchesScore;
  });

  // Dynamic Content-Based Recommendations based on saved/bookmarked titles
  const savedBookObjects = books.filter(b => savedBooks.includes(b.id));
  const savedGenres = Array.from(new Set(savedBookObjects.map(b => b.genre)));
  const savedAuthors = Array.from(new Set(savedBookObjects.map(b => b.author)));

  const recommendedBooks = books.filter(book => {
    // Cannot be already saved
    if (savedBooks.includes(book.id)) return false;
    // Suggest based on genre or author matching any saved book
    return savedGenres.includes(book.genre) || savedAuthors.includes(book.author);
  }).slice(0, 3);

  return (
    <div className="space-y-10">
      
      {/* Search Section Header */}
      <section className="max-w-4xl mx-auto text-center space-y-4">
        <h2 className="font-sans font-extrabold text-3xl text-primary tracking-tight">Discover Academic Insights</h2>
        <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-2xl mx-auto">
          Search using natural language: "Find me the latest research on sustainable urban design in Northern Europe."
        </p>

        {/* AI Semantic Search Input */}
        <div className="relative group ai-glow mt-6">
          <div className="absolute -inset-1 bg-gradient-to-r from-secondary to-[#1a365d] rounded-2xl blur opacity-10 group-focus-within:opacity-20 transition-all"></div>
          <div className="relative flex items-center bg-white border border-slate-100 rounded-2xl p-2 shadow-sm focus-within:ring-2 focus-within:ring-secondary/25">
            <span className="material-symbols-outlined ml-4 text-secondary scale-110">psychology</span>
            <input
              type="text"
              id="ai-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What knowledge are you looking for today?"
              className="w-full border-none outline-none focus:ring-0 py-3 px-4 text-slate-800 font-sans text-sm placeholder:text-slate-400 bg-transparent"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onSearchSubmit(searchQuery);
                }
              }}
            />
            <button
              onClick={() => onSearchSubmit(searchQuery)}
              disabled={isSearching}
              className="bg-primary text-white hover:opacity-95 px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer active:scale-95 whitespace-nowrap"
            >
              {isSearching ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>AI Search</span>
            </button>
          </div>
        </div>

        {/* Dynamic Tag Pills */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {tagPills.map((tag) => (
            <span
              key={tag}
              onClick={() => {
                setSearchQuery(tag);
                onSearchSubmit(tag);
              }}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-primary-container hover:text-white rounded-full font-semibold text-xs text-slate-500 cursor-pointer transition-colors active:scale-95"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Grid Layout of filters and books */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Sidebar Filters (3 columns) */}
        <aside className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-sans font-bold text-base text-primary">Filters</h3>
              <button 
                onClick={handleResetFilters}
                className="text-secondary font-bold text-xs hover:underline cursor-pointer"
              >
                Reset All
              </button>
            </div>

            {/* Genres Selector */}
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Genre</p>
              <div className="space-y-2.5">
                {genres.map((genre) => {
                  const isChecked = selectedGenres.includes(genre);
                  return (
                    <label key={genre} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleGenreToggle(genre)}
                        className="rounded border-slate-200 text-secondary focus:ring-secondary w-4 h-4"
                      />
                      <span className="text-xs font-semibold text-slate-600 group-hover:text-primary transition-colors">
                        {genre}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Rating Selector */}
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Rating</p>
              <div className="flex gap-1 items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setSelectedRating(star)}
                    className="cursor-pointer hover:scale-115 transition-transform"
                  >
                    <Star 
                      className={`w-4 h-4 ${star <= selectedRating ? "text-[#735c00] fill-[#735c00]" : "text-slate-200"}`} 
                    />
                  </button>
                ))}
                <span className="text-xs font-bold text-slate-400 ml-2">{selectedRating}.0+</span>
              </div>
            </div>

            {/* Match Score Range Slider */}
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Match Score</p>
              <input
                type="range"
                min="50"
                max="95"
                value={matchScoreThreshold}
                onChange={(e) => setMatchScoreThreshold(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-secondary"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>{matchScoreThreshold}%</span>
                <span>High Match Only</span>
              </div>
            </div>
          </div>

          {/* AI Insight Sidebar Banner */}
          <div className="bg-primary-container text-white rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="absolute -right-4 -bottom-4 text-white/5 pointer-events-none">
              <span className="material-symbols-outlined text-[100px]">auto_awesome</span>
            </div>
            <div className="relative z-10 space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-secondary-container" />
                <h4 className="font-sans font-bold text-sm text-secondary-container">AI Insight</h4>
              </div>
              <p className="text-xs text-[#86a0cd] font-medium leading-relaxed">
                {aiInsight}
              </p>
              <button 
                onClick={() => alert("Deep research suggest looking into distributed autonomous structures or neural optimization vectors.")}
                className="text-secondary-container font-bold text-xs flex items-center gap-1.5 hover:underline mt-2 cursor-pointer active:scale-95"
              >
                <span>Explore Suggestion</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* Right Book Results Grid (9 columns) */}
        <main className="col-span-12 lg:col-span-9 space-y-6">
          
          {/* Recommended for You Section */}
          {recommendedBooks.length > 0 ? (
            <section className="bg-gradient-to-r from-[#006b5f]/5 to-[#002045]/5 border border-[#006b5f]/10 rounded-2xl p-5 space-y-4 animate-fade-in shadow-sm">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-[#006b5f]/10 text-[#006b5f] rounded-lg">
                  <Sparkles className="w-4 h-4 text-[#006b5f]" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-sm text-[#002045] tracking-tight">Recommended for You</h3>
                  <p className="text-[10px] text-slate-400 font-medium">Personalized suggestions based on your saved peer research</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommendedBooks.map((book) => (
                  <div 
                    key={book.id} 
                    onClick={() => {
                      setSelectedBook(book);
                      setUserRating(0);
                    }}
                    className="bg-white border border-slate-100 rounded-xl p-3 flex gap-3 shadow-sm hover:shadow-md hover:border-[#006b5f]/20 transition-all cursor-pointer group"
                  >
                    <img src={book.cover} alt={book.title} className="w-10 h-14 object-cover rounded shadow-sm flex-shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex flex-col justify-between min-w-0">
                      <div>
                        <h4 className="font-bold text-xs text-[#002045] line-clamp-1 group-hover:text-secondary transition-colors">{book.title}</h4>
                        <p className="text-[9px] text-slate-400 font-semibold mt-0.5">{book.author}</p>
                        <span className="inline-block bg-slate-50 border border-slate-100 text-slate-500 font-bold text-[8px] px-1.5 py-0.25 rounded mt-1">
                          {book.genre}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-[9px] font-extrabold text-[#735c00]">
                        <Star className="w-2.5 h-2.5 fill-[#735c00] text-[#735c00]" />
                        <span>{book.rating} Rating</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <section className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in shadow-xs">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white border border-slate-100 text-slate-400 rounded-xl shrink-0 shadow-xs">
                  <Sparkles className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-xs text-[#002045]">Unlock Personalized Suggestions</h3>
                  <p className="text-[10px] text-slate-400 font-medium leading-relaxed mt-0.5">
                    Save/Bookmark academic volumes using the bookmark icon. The library algorithm will automatically recommend similar research titles.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => {
                  if (books.length > 0) {
                    onToggleSaveBook(books[0].id);
                    alert(`Bookmarked "${books[0].title}" to seed your recommendations!`);
                  }
                }}
                className="px-3 py-1.5 bg-[#002045] hover:bg-opacity-95 text-white text-[10px] font-bold rounded-lg transition-all active:scale-95 shrink-0 cursor-pointer"
              >
                Seed with 1st Book
              </button>
            </section>
          )}

          <div className="flex justify-between items-center">
            <p className="text-xs text-slate-500 font-semibold">
              Showing <span className="font-bold text-primary">{filteredBooks.length}</span> results for{" "}
              <span className="font-bold text-primary">"{searchQuery || "Complex Systems"}"</span>
            </p>

            <div className="flex items-center gap-4">
              <div className="flex bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-md cursor-pointer transition-all ${
                    viewMode === "grid" ? "bg-white text-primary shadow-sm" : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded-md cursor-pointer transition-all ${
                    viewMode === "list" ? "bg-white text-primary shadow-sm" : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none text-xs font-semibold text-slate-500 focus:ring-0 outline-none cursor-pointer"
              >
                <option>Relevance</option>
                <option>Match Score</option>
                <option>Publication Date</option>
              </select>
            </div>
          </div>

          {/* Book Cards Grid */}
          <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
            {filteredBooks.map((book) => {
              const isSaved = savedBooks.includes(book.id);
              const isHighlySuggested = book.rating === 5.0 || book.id === "book-4";
              
              return (
                <div 
                  key={book.id}
                  className={`bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group flex flex-col justify-between ${
                    viewMode === "list" ? "sm:flex-row p-4 gap-6" : ""
                  }`}
                >
                  {/* Card Cover Photo with match score overlay */}
                  <div className={`relative overflow-hidden flex-shrink-0 ${viewMode === "list" ? "w-36 h-48 rounded-xl" : "h-56"}`}>
                    <img 
                      src={book.cover} 
                      alt={book.title} 
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    
                    {/* Dark gradient shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                    {/* Highly suggested floating badge */}
                    {isHighlySuggested && (
                      <div className="absolute top-3.5 right-3.5 z-20">
                        <span className="bg-primary text-secondary-container text-[9px] font-bold px-2.5 py-1 rounded-md uppercase flex items-center gap-1 shadow-sm border border-[#62fae3]/20">
                          <Sparkles className="w-2.5 h-2.5 text-secondary-container" /> Highly Suggested
                        </span>
                      </div>
                    )}

                    {/* Match Score overlay badge */}
                    <div className="absolute top-3.5 left-3.5 z-20">
                      <span className="bg-secondary text-white font-bold text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                        <TrendingUp className="w-3 h-3" /> {book.matchScore || 90}% Match
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 z-20">
                      <span className="bg-secondary/90 text-white font-bold text-[9px] px-2 py-0.5 rounded tracking-widest uppercase">
                        {book.genre}
                      </span>
                      <h4 className="font-sans font-bold text-sm text-white mt-1 truncate leading-tight">
                        {book.title}
                      </h4>
                    </div>
                  </div>

                  {/* Card description details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="text-[11px] font-semibold text-slate-400 line-clamp-1">{book.author}</span>
                        <div className="flex items-center text-[#735c00] flex-shrink-0">
                          <Star className="w-3 h-3 fill-[#735c00]" />
                          <span className="text-[11px] font-bold ml-1">{book.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium line-clamp-2">
                        {book.description}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          setSelectedBook(book);
                          setUserRating(0);
                        }}
                        className="flex-grow py-2.5 bg-[#002045] text-white rounded-lg font-bold text-xs hover:bg-opacity-95 transition-all cursor-pointer active:scale-95"
                      >
                        View Details
                      </button>
                      <button 
                        onClick={() => onToggleSaveBook(book.id)}
                        className={`p-2 border rounded-lg transition-all cursor-pointer active:scale-95 ${
                          isSaved 
                            ? "bg-secondary/10 border-secondary/30 text-secondary" 
                            : "border-slate-100 hover:bg-slate-50 text-slate-400"
                        }`}
                        title={isSaved ? "Saved to Library" : "Bookmark Book"}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4 text-secondary" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="pt-8 flex justify-center items-center gap-1.5">
            <button className="w-9 h-9 border border-slate-100 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <button className="w-9 h-9 bg-primary text-white font-bold text-xs rounded-lg shadow">1</button>
            <button className="w-9 h-9 border border-slate-100 text-xs font-semibold text-slate-500 rounded-lg hover:bg-slate-50 cursor-pointer">2</button>
            <button className="w-9 h-9 border border-slate-100 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </main>
      </div>

      {/* Book Details & Submission Rating Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-100 shadow-xl overflow-hidden flex flex-col md:flex-row relative animate-scale-up">
            <button 
              onClick={() => setSelectedBook(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-primary transition-colors bg-slate-50 hover:bg-slate-100 rounded-full cursor-pointer z-10"
              title="Close Details"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Cover Panel */}
            <div className="w-full md:w-2/5 bg-slate-50 p-6 flex flex-col items-center justify-center border-r border-slate-100">
              <img 
                src={selectedBook.cover} 
                alt={selectedBook.title} 
                className="w-36 h-52 object-cover rounded-xl shadow-md border border-slate-200/50"
                referrerPolicy="no-referrer"
              />
              <div className="mt-4 text-center space-y-2">
                <span className="bg-secondary/15 text-secondary font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {selectedBook.genre}
                </span>
                <p className="text-[10px] font-mono text-slate-400 font-medium">ISBN: {selectedBook.isbn}</p>
                <div className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded-lg">
                  In Stock: {selectedBook.inStock}
                </div>
              </div>

              {/* Printable Asset QR label section */}
              <div className="mt-5 pt-4 border-t border-slate-200 w-full flex flex-col items-center gap-2">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest font-mono">ID: {selectedBook.id}</p>
                
                <div className="p-2.5 bg-white border border-slate-200 rounded-xl shadow-xs flex items-center justify-center relative group">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(`smartlibrary://book/${selectedBook.id}`)}`}
                    alt="Book Asset QR Code" 
                    className="w-20 h-20"
                  />
                  <div className="absolute inset-0 bg-[#002045]/90 text-white text-[9px] font-bold flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 rounded-xl transition-all p-1 text-center select-none">
                    <span className="material-symbols-outlined text-sm mb-1">qr_code_scanner</span>
                    <span>Ready for Scan</span>
                  </div>
                </div>

                <div className="flex gap-1.5 w-full mt-1">
                  <button
                    onClick={() => {
                      const printWindow = window.open("", "_blank");
                      if (printWindow) {
                        printWindow.document.write(`
                          <html>
                            <head>
                              <title>Print Asset Label: ${selectedBook.title}</title>
                              <style>
                                body { font-family: system-ui, sans-serif; text-align: center; padding: 40px; background: #ffffff; color: #002045; }
                                .label-card { border: 2px dashed #002045; padding: 24px; border-radius: 12px; display: inline-block; width: 300px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
                                .qr-img { width: 160px; height: 160px; margin: 20px 0; }
                                .title { font-weight: 800; font-size: 18px; margin: 5px 0; line-height: 1.2; }
                                .author { font-size: 13px; color: #64748b; margin-top: 4px; margin-bottom: 12px; font-weight: 500; }
                                .meta { font-family: monospace; font-size: 11px; background: #f1f5f9; padding: 6px 12px; border-radius: 6px; font-weight: bold; }
                              </style>
                            </head>
                            <body>
                              <div class="label-card">
                                <div class="title">${selectedBook.title}</div>
                                <div class="author">By ${selectedBook.author}</div>
                                <img class="qr-img" src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(`smartlibrary://book/${selectedBook.id}`)}" />
                                <div class="meta">ASSET: ${selectedBook.id}<br/>ISBN: ${selectedBook.isbn}</div>
                              </div>
                              <script>
                                window.onload = function() { window.print(); }
                              </script>
                            </body>
                          </html>
                        `);
                        printWindow.document.close();
                      }
                    }}
                    className="flex-1 py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                    title="Print QR label"
                  >
                    <span className="material-symbols-outlined text-xs">print</span>
                    <span>Print QR</span>
                  </button>
                  <button
                    onClick={() => {
                      onBookReserve(selectedBook.title);
                      alert(`[Simulated scan] Successfully scanned QR label for "${selectedBook.title}" with a mobile device. Asset status updated!`);
                    }}
                    className="flex-1 py-1.5 px-2 bg-secondary/10 hover:bg-secondary/20 text-secondary text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                    title="Simulate mobile scanner scan"
                  >
                    <span className="material-symbols-outlined text-xs">qr_code_scanner</span>
                    <span>Scan</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Information Panel */}
            <div className="w-full md:w-3/5 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <h3 className="font-sans font-extrabold text-xl text-primary leading-tight">{selectedBook.title}</h3>
                <p className="text-xs font-bold text-slate-500">By {selectedBook.author}</p>
                
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-[#735c00]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(selectedBook.rating) ? "fill-[#735c00] text-[#735c00]" : "text-slate-200"}`} />
                    ))}
                  </div>
                  <span className="text-xs font-extrabold text-primary">{selectedBook.rating} / 5.0</span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {selectedBook.description}
                </p>
              </div>

              {/* STAR RATING INPUT COMPONENT */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                <div>
                  <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary text-sm">reviews</span>
                    <span>Submit Your Academic Rating</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                    Have you borrowed or consulted this research volume? Share your academic rating with other university fellows.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const isHovered = hoverRating !== null && starValue <= hoverRating;
                      const isSelected = hoverRating === null && starValue <= userRating;
                      return (
                        <button
                          key={starValue}
                          onMouseEnter={() => setHoverRating(starValue)}
                          onMouseLeave={() => setHoverRating(null)}
                          onClick={() => setUserRating(starValue)}
                          className="cursor-pointer hover:scale-115 transition-transform"
                          type="button"
                          title={`Rate ${starValue} Stars`}
                        >
                          <Star 
                            className={`w-5 h-5 transition-colors ${
                              isHovered || isSelected 
                                ? "text-[#735c00] fill-[#735c00]" 
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs font-bold text-slate-500 min-w-[60px]">
                    {userRating > 0 ? `${userRating}.0 / 5.0` : "Select stars"}
                  </span>
                </div>

                <button
                  onClick={() => {
                    if (userRating === 0) {
                      alert("Please select a star rating first.");
                      return;
                    }
                    if (onUpdateBookRating) {
                      onUpdateBookRating(selectedBook.id, userRating);
                    }
                    setSelectedBook(prev => prev ? {
                      ...prev,
                      rating: parseFloat(((prev.rating * 4 + userRating) / 5).toFixed(1))
                    } : null);
                    setUserRating(0);
                    alert("Rating submitted successfully! Thank you for contributing your peer review to the SmartLibrary catalog.");
                  }}
                  className="w-full py-2 bg-secondary text-white rounded-lg text-xs font-bold hover:opacity-95 cursor-pointer active:scale-95 transition-all shadow-sm"
                >
                  Submit Peer Rating
                </button>
              </div>

              {/* Action Reserve button */}
              <button
                onClick={() => {
                  onBookReserve(selectedBook.title);
                  setSelectedBook(null);
                }}
                className="w-full py-2.5 bg-[#002045] text-white rounded-xl font-bold text-xs hover:bg-opacity-95 cursor-pointer active:scale-95 transition-all"
              >
                Request Borrow Clearance
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
