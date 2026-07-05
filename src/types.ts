export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  rating: number;
  isbn: string;
  inStock: string;
  status: "Available" | "Reserved" | "Borrowed";
  cover: string;
  description: string;
  growth?: string;
  trendingStatus?: string;
  matchScore?: number;
}

export interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

export interface Reader {
  id: string;
  name: string;
  initial: string;
  department: string;
  status: "Good Standing" | "1 Overdue" | "Overdue";
  items: number;
  bgClass: string;
  textClass: string;
}

export type ActiveView = 
  | "dashboard" 
  | "browse" 
  | "my-library" 
  | "analytics" 
  | "inventory" 
  | "user-management";

export type UserRole = "Librarian" | "Student";
