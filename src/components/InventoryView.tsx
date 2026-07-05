import React, { useState } from "react";
import { 
  FileDown, 
  Plus, 
  Filter, 
  Archive, 
  Tag, 
  Trash2, 
  Sparkles, 
  TrendingUp, 
  History, 
  HelpCircle,
  MoreVertical,
  Check,
  X,
  Database
} from "lucide-react";
import { Book } from "../types";

interface InventoryViewProps {
  books: Book[];
  onAddBook: (newBook: Omit<Book, "id">) => void;
  onDeleteBook: (bookId: string) => void;
  onReorderBook?: (bookId: string, quantity: number) => void;
  onBulkUpdateStatus?: (bookIds: string[], status: "Available" | "Reserved" | "Borrowed") => void;
}

export default function InventoryView({ books, onAddBook, onDeleteBook, onReorderBook, onBulkUpdateStatus }: InventoryViewProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterGenre, setFilterGenre] = useState("All Books");

  // Form states
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("Theoretical Physics");
  const [isbn, setIsbn] = useState("978-3-16-");
  const [stockTotal, setStockTotal] = useState(15);
  const [description, setDescription] = useState("");

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(books.map(b => b.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (bookId: string) => {
    if (selectedIds.includes(bookId)) {
      setSelectedIds(selectedIds.filter(id => id !== bookId));
    } else {
      setSelectedIds([...selectedIds, bookId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author) {
      alert("Please fill in the title and author.");
      return;
    }
    
    onAddBook({
      title,
      author,
      genre,
      rating: 4.5,
      isbn: isbn || "978-3-16-148410-0",
      inStock: `${stockTotal}/${stockTotal}`,
      status: "Available",
      cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=200&auto=format&fit=crop",
      description: description || "New academic volume added to the SmartLibrary catalog directory."
    });

    // Reset Form
    setTitle("");
    setAuthor("");
    setIsbn("978-3-16-");
    setStockTotal(15);
    setDescription("");
    setShowAddForm(false);
    alert(`Successfully added "${title}" to library catalog!`);
  };

  const handleExportCSV = () => {
    // Generate CSV string
    const headers = "ID,Title,Author,Genre,ISBN,InStock,Status,Rating\n";
    const rows = books.map(b => 
      `"${b.id}","${b.title}","${b.author}","${b.genre}","${b.isbn}","${b.inStock}","${b.status}",${b.rating}`
    ).join("\n");
    
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `smartlibrary_inventory_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) {
      alert("No books selected.");
      return;
    }
    if (confirm(`Are you sure you want to delete the ${selectedIds.length} selected books?`)) {
      selectedIds.forEach(id => onDeleteBook(id));
      setSelectedIds([]);
      alert("Selected books successfully removed from catalog.");
    }
  };

  // Specific Row recommendation boxes matching Screen 4
  const getAIRecommendation = (bookId: string) => {
    switch (bookId) {
      case "book-1":
      case "book-5":
        return (
          <div className="flex items-start gap-2 bg-secondary/5 p-3 rounded-xl border border-secondary/10">
            <span className="material-symbols-outlined text-secondary text-sm mt-0.5">trending_up</span>
            <p className="text-[11px] text-[#007165] leading-normal font-semibold">
              <span className="font-extrabold text-[#002045]">High Demand.</span> Predicted 40% increase in circulation for upcoming term. <span className="font-extrabold text-secondary hover:underline cursor-pointer" onClick={() => alert('Order generated for 5 additional copies.')}>Order 5 more.</span>
            </p>
          </div>
        );
      case "book-2":
      case "book-9":
        return (
          <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span className="material-symbols-outlined text-slate-400 text-sm mt-0.5">check_circle</span>
            <p className="text-[11px] text-slate-500 leading-normal font-semibold">
              <span className="font-extrabold text-slate-700">Stable demand.</span> Current stock levels are sufficient for projected semester requirements.
            </p>
          </div>
        );
      case "book-3":
      case "book-7":
        return (
          <div className="flex items-start gap-2 bg-secondary/5 p-3 rounded-xl border border-secondary/10">
            <span className="material-symbols-outlined text-secondary text-sm mt-0.5">bolt</span>
            <p className="text-[11px] text-[#007165] leading-normal font-semibold">
              <span className="font-extrabold text-[#002045]">Usage Spike.</span> Recommendation: Digitization request count high. <span className="font-extrabold text-secondary hover:underline cursor-pointer" onClick={() => alert('Digital processing initiated for e-book ingestion.')}>Enable e-book access.</span>
            </p>
          </div>
        );
      case "book-8":
        return (
          <div className="flex items-start gap-2 bg-rose-50 p-3 rounded-xl border border-rose-100">
            <span className="material-symbols-outlined text-rose-500 text-sm mt-0.5">priority_high</span>
            <p className="text-[11px] text-rose-700 leading-normal font-semibold">
              <span className="font-extrabold text-[#ba1a1a]">Declining Utility.</span> Low checkout rate over 24 months. <span className="font-extrabold text-rose-600 hover:underline cursor-pointer" onClick={() => alert('Relocation request triggered to move item to basement storage.')}>Consolidate to storage?</span>
            </p>
          </div>
        );
      default:
        return (
          <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100/50">
            <p className="text-[11px] text-slate-400 font-semibold leading-normal">
              No immediate procurement action necessary.
            </p>
          </div>
        );
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-emerald-50 text-emerald-700 border border-emerald-100";
      case "Reserved":
        return "bg-amber-50 text-amber-700 border border-amber-100";
      case "Borrowed":
        return "bg-slate-100 text-slate-500 border border-slate-200";
      default:
        return "bg-slate-50 text-slate-400";
    }
  };

  const filteredBooks = books.filter(b => {
    if (filterGenre === "All Books") return true;
    if (filterGenre === "Textbooks") return b.genre === "Theoretical Physics";
    if (filterGenre === "Research Papers") return b.genre === "Cognitive Science";
    if (filterGenre === "Periodicals") return b.genre === "Environmental Law";
    return true;
  });

  const outOfStockBooks = books.filter(b => {
    const currentStock = parseInt(b.inStock.split("/")[0]) || 0;
    return currentStock === 0;
  });

  return (
    <div className="space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-sans font-bold text-3xl text-primary tracking-tight">Catalog Inventory</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">Real-time management of academic assets and AI-driven procurement insights.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-primary font-bold text-xs hover:bg-slate-50 cursor-pointer active:scale-95 transition-all"
          >
            <FileDown className="w-4 h-4 text-slate-400" />
            <span>Export CSV</span>
          </button>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#002045] text-white rounded-lg font-bold text-xs hover:bg-opacity-95 cursor-pointer active:scale-95 transition-all"
          >
            {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>Add New Asset</span>
          </button>
        </div>
      </div>

      {/* Out of Stock automated alert section */}
      {outOfStockBooks.length > 0 && (
        <div className="bg-rose-50 border border-rose-100 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm animate-fade-in">
          <div className="flex items-start gap-3.5">
            <div className="p-3 bg-rose-500/10 text-rose-600 rounded-xl mt-0.5 shrink-0">
              <span className="material-symbols-outlined text-2xl font-bold">warning</span>
            </div>
            <div>
              <h4 className="font-sans font-bold text-sm text-[#ba1a1a]">Immediate Action Required: Critical Stock Depletions</h4>
              <p className="text-xs text-rose-700/80 font-medium mt-1">
                The following {outOfStockBooks.length} research volume{outOfStockBooks.length > 1 ? 's are' : ' is'} currently out of stock (0 available). Re-ordering is required to meet current reservation demand.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {outOfStockBooks.map(book => (
                  <span key={book.id} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-rose-200 text-[#ba1a1a] text-[10px] font-bold rounded-lg shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
                    {book.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => {
                outOfStockBooks.forEach(b => onReorderBook?.(b.id, 5));
                alert(`Successfully generated bulk procurement re-order for ${outOfStockBooks.length} items (5 copies each).`);
              }}
              className="px-4 py-2 bg-[#ba1a1a] text-white text-xs font-bold rounded-lg hover:bg-opacity-95 active:scale-95 transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">shopping_cart</span>
              <span>Re-order All (+5 Copies Each)</span>
            </button>
          </div>
        </div>
      )}

      {/* Stats KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-primary/5 rounded-lg text-primary">
              <span className="material-symbols-outlined">menu_book</span>
            </div>
            <span className="text-secondary font-bold text-xs">+2.4%</span>
          </div>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider mb-1">Total Volumes</p>
          <h3 className="text-2xl font-bold text-primary tracking-tight">{books.length + 124792}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-700">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
          </div>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider mb-1">Available Now</p>
          <h3 className="text-2xl font-bold text-primary tracking-tight">98,215</h3>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-amber-500 border-y border-r border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-amber-50 rounded-lg text-amber-700">
              <span className="material-symbols-outlined">hourglass_empty</span>
            </div>
          </div>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider mb-1">Reserved</p>
          <h3 className="text-2xl font-bold text-primary tracking-tight">4,112</h3>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-[0_4px_12px_rgba(0,32,69,0.02)] overflow-hidden relative">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-secondary/10 rounded-lg text-secondary">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider mb-1">AI Procurement Alerts</p>
            <h3 className="text-2xl font-bold text-secondary tracking-tight">12 Items</h3>
          </div>
        </div>
      </div>

      {/* Inline Adding Book Form Panel */}
      {showAddForm && (
        <div className="bg-white border border-slate-200/60 rounded-xl p-6 shadow-md transition-all">
          <div className="flex items-center gap-2 mb-4 text-[#002045] font-bold">
            <Database className="w-5 h-5 text-secondary" />
            <h3 className="font-sans">Catalog New Asset Information</h3>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Book Title *</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                className="w-full border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-secondary"
                placeholder="e.g. Advanced Quantum Networks"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Author Name *</label>
              <input 
                type="text" 
                value={author} 
                onChange={(e) => setAuthor(e.target.value)} 
                className="w-full border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-secondary"
                placeholder="e.g. Dr. Sarah Chen"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Genre Segment</label>
              <select 
                value={genre} 
                onChange={(e) => setGenre(e.target.value)} 
                className="w-full border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-secondary text-slate-700 bg-white"
              >
                <option>Theoretical Physics</option>
                <option>Cognitive Science</option>
                <option>Economic History</option>
                <option>Environmental Law</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">ISBN-13 Number</label>
              <input 
                type="text" 
                value={isbn} 
                onChange={(e) => setIsbn(e.target.value)} 
                className="w-full border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-secondary"
                placeholder="e.g. 978-3-16-148410-0"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Stock Count</label>
              <input 
                type="number" 
                value={stockTotal} 
                onChange={(e) => setStockTotal(parseInt(e.target.value) || 1)} 
                className="w-full border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-secondary"
                min="1"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Short Summary</label>
              <input 
                type="text" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                className="w-full border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-secondary"
                placeholder="Short outline of the material contents..."
              />
            </div>

            <div className="col-span-1 md:col-span-2 pt-4 flex gap-3 justify-end">
              <button 
                type="button" 
                onClick={() => setShowAddForm(false)}
                className="px-5 py-2 border border-slate-200 text-slate-500 rounded-lg font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-5 py-2 bg-secondary text-white rounded-lg font-bold text-xs hover:opacity-95 cursor-pointer active:scale-95"
              >
                Save to Catalog
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table Management Container */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        
        {/* Table Controls Panel Header */}
        <div className="p-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200 text-slate-500">
              <Filter className="w-3.5 h-3.5" />
              <span className="text-[11px] font-bold text-slate-600">Filters</span>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-400">Show:</span>
              <select 
                value={filterGenre}
                onChange={(e) => setFilterGenre(e.target.value)}
                className="bg-transparent border-none text-xs font-bold text-primary focus:ring-0 outline-none cursor-pointer"
              >
                <option>All Books</option>
                <option>Textbooks</option>
                <option>Research Papers</option>
                <option>Periodicals</option>
              </select>
            </div>
          </div>

          {/* Bulk Action Controls */}
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 rounded-lg border border-amber-200 animate-fade-in">
              <span className="text-[10px] text-amber-700 font-bold mr-2">{selectedIds.length} Selected:</span>
              
              <button 
                onClick={() => alert(`Archived ${selectedIds.length} volumes.`)}
                className="p-1.5 hover:bg-white rounded-md text-slate-500 hover:text-slate-800 transition-colors"
                title="Archive Selected"
              >
                <Archive className="w-3.5 h-3.5" />
              </button>
              
              <button 
                onClick={() => alert(`Tags attached successfully.`)}
                className="p-1.5 hover:bg-white rounded-md text-slate-500 hover:text-slate-800 transition-colors"
                title="Tag Selected"
              >
                <Tag className="w-3.5 h-3.5" />
              </button>

              <button 
                onClick={() => {
                  if (onBulkUpdateStatus) {
                    onBulkUpdateStatus(selectedIds, "Available");
                    setSelectedIds([]);
                    alert(`Successfully updated status to Available for ${selectedIds.length} volumes.`);
                  } else {
                    alert("Status update handler is not available.");
                  }
                }}
                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer"
                title="Mark Selected as Available"
              >
                <Check className="w-3 h-3" />
                <span>Mark Available</span>
              </button>
              
              <button 
                onClick={handleBulkDelete}
                className="p-1.5 hover:bg-white rounded-md text-rose-600 hover:text-rose-800 transition-colors"
                title="Delete Selected"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Catalog Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[11px] text-slate-400 uppercase tracking-wider font-bold">
                <th className="px-6 py-4 w-12 text-center">
                  <input 
                    type="checkbox" 
                    onChange={handleSelectAll}
                    checked={selectedIds.length === books.length && books.length > 0}
                    className="rounded border-slate-200 text-secondary focus:ring-secondary w-4 h-4 cursor-pointer"
                  />
                </th>
                <th className="px-6 py-4">Book Details</th>
                <th className="px-6 py-4 text-center">ISBN-13</th>
                <th className="px-6 py-4 text-center">In Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-secondary flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Insights</span>
                </th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBooks.map((book) => {
                const isChecked = selectedIds.includes(book.id);
                return (
                  <tr 
                    key={book.id} 
                    className={`hover:bg-slate-50/40 transition-colors group ${
                      isChecked ? "bg-primary/5" : ""
                    }`}
                  >
                    <td className="px-6 py-4 text-center">
                      <input 
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleSelectRow(book.id)}
                        className="rounded border-slate-200 text-secondary focus:ring-secondary w-4 h-4 cursor-pointer"
                      />
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={book.cover} 
                          alt={book.title} 
                          className="w-10 h-14 bg-slate-100 rounded border border-slate-200/50 overflow-hidden flex-shrink-0 object-cover shadow-sm group-hover:scale-105 transition-transform"
                        />
                        <div>
                          <p className="font-bold text-xs text-primary leading-tight group-hover:text-secondary transition-colors">
                            {book.title}
                          </p>
                          <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                            {book.author} • {book.genre}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-center font-mono text-xs text-slate-400">
                      {book.isbn}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className={`font-bold text-xs px-2 py-0.5 rounded ${
                          book.inStock.startsWith("0/") 
                            ? "text-[#ba1a1a] bg-rose-50 border border-rose-100 animate-pulse" 
                            : "text-primary"
                        }`}>
                          {book.inStock}
                        </span>
                        {book.inStock.startsWith("0/") && onReorderBook && (
                          <button
                            onClick={() => {
                              onReorderBook(book.id, 5);
                              alert(`Procurement request submitted! Added 5 copies to "${book.title}".`);
                            }}
                            className="mt-1.5 text-[10px] font-extrabold text-rose-600 hover:underline flex items-center gap-0.5 cursor-pointer"
                          >
                            <span>Re-order +5</span>
                          </button>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-[9px] font-bold rounded-full uppercase leading-none ${getStatusBadgeClass(book.status)}`}>
                        {book.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 max-w-sm">
                      {getAIRecommendation(book.id)}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => {
                          if (confirm(`Remove "${book.title}" from catalog inventory?`)) {
                            onDeleteBook(book.id);
                          }
                        }}
                        className="p-1.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-[#ba1a1a] transition-colors cursor-pointer"
                        title="Delete Book"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination details */}
        <div className="px-6 py-4 bg-slate-50/50 flex items-center justify-between border-t border-slate-100">
          <p className="text-xs text-slate-400 font-medium">
            Showing <span className="font-bold text-primary">1-{filteredBooks.length}</span> of <span className="font-bold text-primary">{books.length + 124792}</span> items
          </p>

          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-200 text-slate-400 transition-colors" disabled>
              <span className="material-symbols-outlined text-[16px]">chevron_left</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white text-xs font-bold shadow-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-xs font-semibold text-slate-500 transition-colors">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-xs font-semibold text-slate-500 transition-colors">3</button>
            <span className="px-2 text-slate-300 font-bold">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-xs font-semibold text-slate-500 transition-colors">12,480</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 transition-colors">
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
