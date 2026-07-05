import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import LibrarianDashboard from "./components/LibrarianDashboard";
import StudentDashboard from "./components/StudentDashboard";
import BookBrowse from "./components/BookBrowse";
import InventoryView from "./components/InventoryView";
import MyLibraryView from "./components/MyLibraryView";
import AnalyticsView from "./components/AnalyticsView";
import UserManagementView from "./components/UserManagementView";
import AiAssistantChat from "./components/AiAssistantChat";
import { Book, ActiveView, UserRole } from "./types";

// Initial catalog database
const initialBooks: Book[] = [
  {
    id: "book-1",
    title: "The Nature of Space and Time",
    author: "Stephen Hawking, Roger Penrose",
    genre: "Theoretical Physics",
    rating: 4.9,
    isbn: "978-3-16-148410-0",
    inStock: "12/15",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop",
    description: "A critical debate between two of the world's leading physicists on the fundamental nature of the universe.",
    growth: "+150%",
    trendingStatus: "High Growth"
  },
  {
    id: "book-2",
    title: "Cognitive Patterns",
    author: "Dr. Aris Thorne",
    genre: "Cognitive Science",
    rating: 4.7,
    isbn: "978-0-12-345678-9",
    inStock: "8/10",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400&auto=format&fit=crop",
    description: "Exploring the architecture of thought and the systematic biases that shape human decision making.",
    growth: "+45%",
    trendingStatus: "Moderate Growth"
  },
  {
    id: "book-3",
    title: "Renaissance Structures",
    author: "L.V. Ricci",
    genre: "Economic History",
    rating: 4.8,
    isbn: "978-0-12-345678-9",
    inStock: "0/4",
    status: "Reserved",
    cover: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=400&auto=format&fit=crop",
    description: "A definitive guide to the geometric precision and aesthetic brilliance of 15th-century Italian architecture.",
    growth: "+12%",
    trendingStatus: "Stable"
  },
  {
    id: "book-4",
    title: "Systems Design for AI",
    author: "Alan Turing Jr.",
    genre: "Theoretical Physics",
    rating: 5.0,
    isbn: "978-0-32-155823-7",
    inStock: "22/25",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop",
    description: "Scalable architectures for the next generation of generative intelligence and distributed computing.",
    growth: "+220%",
    trendingStatus: "High Growth"
  },
  {
    id: "book-5",
    title: "Quantum Neural Networks",
    author: "Dr. Sarah Chen",
    genre: "Theoretical Physics",
    rating: 4.9,
    isbn: "978-3-16-168235-1",
    inStock: "12/15",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=400&auto=format&fit=crop",
    description: "An advanced exploration of theoretical frameworks crossing quantum computations with artificial neural units.",
    growth: "+40%",
    trendingStatus: "High Growth"
  },
  {
    id: "book-6",
    title: "Medieval Architectural History",
    author: "Prof. Alistair Thorne",
    genre: "Environmental Law",
    rating: 4.6,
    isbn: "978-0-12-345678-9",
    inStock: "0/4",
    status: "Reserved",
    cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400&auto=format&fit=crop",
    description: "A historical cataloging of structural styles, religious layouts, and masonry techniques of the middle ages.",
    growth: "+5%",
    trendingStatus: "Stable"
  },
  {
    id: "book-7",
    title: "Sustainable Urban Systems",
    author: "Ingrid Bergman",
    genre: "Environmental Law",
    rating: 4.5,
    isbn: "978-1-59-327584-6",
    inStock: "3/8",
    status: "Borrowed",
    cover: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=400&auto=format&fit=crop",
    description: "Modern frameworks for urban ecosystem balancing, sustainable logistics, and renewable local materials.",
    growth: "+120%",
    trendingStatus: "High Growth"
  },
  {
    id: "book-8",
    title: "Advanced Genomics",
    author: "Dr. Marcus Wu",
    genre: "Cognitive Science",
    rating: 4.8,
    isbn: "978-0-32-155823-7",
    inStock: "22/25",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?q=80&w=400&auto=format&fit=crop",
    description: "Deep dive into computational modeling of genomic sequences, transcriptomics, and CRISPR splicing vectors.",
    growth: "-15%",
    trendingStatus: "Declining"
  }
];

export default function App() {
  const [role, setRole] = useState<UserRole>("Librarian");
  const [activeView, setActiveView] = useState<ActiveView>("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [savedBooks, setSavedBooks] = useState<string[]>(["book-1", "book-4"]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(2);
  const [isSearching, setIsSearching] = useState(false);
  const [aiInsight, setAiInsight] = useState(
    "Based on your recent interest in 'Neural Networks', the 'Complexity Theory' collection provides deep methodologies."
  );

  const toggleRole = () => {
    setRole(role === "Librarian" ? "Student" : "Librarian");
  };

  // Triggers when a user presses AI Search inside BookBrowse
  const handleSearchSubmit = async (queryToSearch: string) => {
    setIsSearching(true);
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: queryToSearch }),
      });

      const data = await response.json();
      if (data.books) {
        setBooks(data.books);
      }
      if (data.aiInsight) {
        setAiInsight(data.aiInsight);
      }
    } catch (error) {
      console.error("Search error, falling back to local search:", error);
      // Client-side fallback
      const filtered = initialBooks.map((b) => {
        let score = 50;
        if (
          b.title.toLowerCase().includes(queryToSearch.toLowerCase()) ||
          b.author.toLowerCase().includes(queryToSearch.toLowerCase())
        ) {
          score = 95;
        } else {
          score = Math.floor(Math.random() * 30) + 60;
        }
        return { ...b, matchScore: score };
      });
      setBooks(filtered);
    } finally {
      setIsSearching(false);
    }
  };

  // CRUD book catalog handlers (Interactive!)
  const handleAddBook = (newBook: Omit<Book, "id">) => {
    const bookWithId: Book = {
      ...newBook,
      id: `book-new-${Date.now()}`,
    };
    setBooks([bookWithId, ...books]);
  };

  const handleDeleteBook = (bookId: string) => {
    setBooks(books.filter((b) => b.id !== bookId));
  };

  const handleToggleSaveBook = (bookId: string) => {
    if (savedBooks.includes(bookId)) {
      setSavedBooks(savedBooks.filter((id) => id !== bookId));
    } else {
      setSavedBooks([...savedBooks, bookId]);
    }
  };

  const handleBookReserve = (bookTitle: string) => {
    alert(`Success! "${bookTitle}" has been reserved for your account clearance. You can pick it up at the main desk.`);
    setNotificationCount((prev) => prev + 1);
  };

  const handleNavigateToBook = (bookId: string) => {
    setActiveView("browse");
    const book = books.find((b) => b.id === bookId);
    if (book) {
      setSearchQuery(book.title);
      handleSearchSubmit(book.title);
    }
  };

  const handleReorderBook = (bookId: string, quantity: number = 5) => {
    setBooks((prevBooks) =>
      prevBooks.map((b) => {
        if (b.id === bookId) {
          const parts = b.inStock.split("/");
          const current = parseInt(parts[0]) || 0;
          const total = parseInt(parts[1]) || 0;
          const newCurrent = current + quantity;
          const newTotal = total + quantity;
          return {
            ...b,
            inStock: `${newCurrent}/${newTotal}`,
            status: "Available" as const,
          };
        }
        return b;
      })
    );
  };

  const handleUpdateBookRating = (bookId: string, newRating: number) => {
    setBooks((prevBooks) =>
      prevBooks.map((b) => {
        if (b.id === bookId) {
          const updatedRating = parseFloat(((b.rating * 4 + newRating) / 5).toFixed(1));
          return {
            ...b,
            rating: updatedRating,
          };
        }
        return b;
      })
    );
  };

  const handleNotificationsClick = () => {
    alert("Alert clearance feed: All credentials and reservation slots are currently active.");
    setNotificationCount(0);
  };

  const handleBulkUpdateStatus = (bookIds: string[], newStatus: "Available" | "Reserved" | "Borrowed") => {
    setBooks((prevBooks) =>
      prevBooks.map((b) => {
        if (bookIds.includes(b.id)) {
          return {
            ...b,
            status: newStatus,
            inStock: newStatus === "Available" ? "15/15" : "0/15",
          };
        }
        return b;
      })
    );
  };

  // Render view router
  const renderActiveView = () => {
    switch (activeView) {
      case "dashboard":
        return role === "Librarian" ? (
          <LibrarianDashboard
            onNavigateToView={setActiveView}
            onNavigateToBook={handleNavigateToBook}
          />
        ) : (
          <StudentDashboard
            onNavigateToView={setActiveView}
            onNavigateToBook={handleNavigateToBook}
            onBookReserve={handleBookReserve}
          />
        );
      case "browse":
        return (
          <BookBrowse
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            books={books}
            onSearchSubmit={handleSearchSubmit}
            aiInsight={aiInsight}
            isSearching={isSearching}
            onBookReserve={handleBookReserve}
            savedBooks={savedBooks}
            onToggleSaveBook={handleToggleSaveBook}
            onUpdateBookRating={handleUpdateBookRating}
          />
        );
      case "my-library":
        return (
          <MyLibraryView
            role={role}
            books={books}
            savedBooks={savedBooks}
            onToggleSaveBook={handleToggleSaveBook}
            onBookReserve={handleBookReserve}
          />
        );
      case "analytics":
        return <AnalyticsView />;
      case "inventory":
        return (
          <InventoryView
            books={books}
            onAddBook={handleAddBook}
            onDeleteBook={handleDeleteBook}
            onReorderBook={handleReorderBook}
            onBulkUpdateStatus={handleBulkUpdateStatus}
          />
        );
      case "user-management":
        return <UserManagementView />;
      default:
        return role === "Librarian" ? (
          <LibrarianDashboard
            onNavigateToView={setActiveView}
            onNavigateToBook={handleNavigateToBook}
          />
        ) : (
          <StudentDashboard
            onNavigateToView={setActiveView}
            onNavigateToBook={handleNavigateToBook}
            onBookReserve={handleBookReserve}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans antialiased">
      {/* Fixed Left Sidebar */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        role={role}
        toggleRole={toggleRole}
        onOpenChat={() => setIsChatOpen(true)}
      />

      {/* Main layout frame */}
      <div className="flex-1 ml-[280px] flex flex-col min-h-screen">
        {/* Top Floating Header */}
        <Header
          role={role}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearchSubmit={(e) => {
            setActiveView("browse");
            handleSearchSubmit(searchQuery);
          }}
          notificationCount={notificationCount}
          onNotificationClick={handleNotificationsClick}
          books={books}
          onNavigateToBook={handleNavigateToBook}
        />

        {/* Inner container with page margins */}
        <main className="flex-1 pt-24 pb-12 px-8 max-w-7xl w-full mx-auto">
          {renderActiveView()}
        </main>
      </div>

      {/* Slide-out AI Assistant chat panel */}
      <AiAssistantChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        role={role}
      />
    </div>
  );
}
