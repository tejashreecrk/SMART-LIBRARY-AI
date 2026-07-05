import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client if API key is present
let ai: GoogleGenAI | null = null;
const getGeminiClient = (): GoogleGenAI => {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI features will run in mock mode.");
      throw new Error("GEMINI_API_KEY is required");
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
};

// Rich catalog database
const catalogBooks = [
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
    genre: "Theoretical Physics", // Grouping under selected tags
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
    genre: "Environmental Law", // Filter alignment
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
  },
  {
    id: "book-9",
    title: "Algorithmic Ethics",
    author: "Marcus Thorne",
    genre: "Cognitive Science",
    rating: 4.8,
    isbn: "978-1-12-148112-2",
    inStock: "5/5",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400&auto=format&fit=crop",
    description: "An analysis of systemic biases in decision networks, ethical model evaluation frameworks, and future legislation.",
    growth: "+150%",
    trendingStatus: "High Growth"
  },
  {
    id: "book-10",
    title: "The Green City",
    author: "Julian Vance",
    genre: "Environmental Law",
    rating: 4.4,
    isbn: "978-2-12-145622-4",
    inStock: "6/6",
    status: "Available",
    cover: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=400&auto=format&fit=crop",
    description: "Vibrant teal botanical illustrations paired with modern urban planning theories for dense botanical integration.",
    growth: "+12%",
    trendingStatus: "Stable"
  }
];

// Helper to generate text or structure with Gemini
app.post("/api/search", async (req, res) => {
  const { query, filters } = req.body;
  if (!query) {
    return res.json({ books: catalogBooks.map(b => ({ ...b, matchScore: 90 })) });
  }

  try {
    const aiClient = getGeminiClient();
    
    const prompt = `You are the backend AI search engine for a prestigious academic library named "SmartLibrary AI".
The user has searched the catalog with this natural language query: "${query}".
The current selected category filters are: ${JSON.stringify(filters || {})}.

Here is the entire book catalog as a JSON string:
${JSON.stringify(catalogBooks, null, 2)}

Your task is to analyze how relevant each book is to the user's natural language query "${query}", and return a JSON object containing:
1. "aiInsight": A beautiful, highly professional 2-sentence synthesis message (like a librarian's insight) explaining what subjects in the catalog or related fields are most relevant to this search.
2. "matchScores": An object mapping each book's "id" to an integer "matchScore" between 50 and 99 (reflecting relevance to the query).
3. "suggestedTag": A single string name of a popular topic related to the query (e.g. "Quantum Ethics", "Urban Infrastructure", "Digital Ethics").

Return ONLY valid JSON that conforms exactly to this schema:
{
  "aiInsight": "Based on your interest in [topic], the catalog's [related collection] provides deep methodologies for [subtopic].",
  "matchScores": {
    "book-1": 95,
    "book-2": 60,
    ...
  },
  "suggestedTag": "Quantum Ethics"
}`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const resultText = response.text || "{}";
    const data = JSON.parse(resultText);

    // Merge match scores into books
    const scoredBooks = catalogBooks.map(book => {
      const matchScore = data.matchScores && data.matchScores[book.id] !== undefined
        ? data.matchScores[book.id]
        : Math.floor(Math.random() * 30) + 60; // fallback
      return { ...book, matchScore };
    });

    // Sort books by match score descending
    scoredBooks.sort((a, b) => b.matchScore - a.matchScore);

    res.json({
      aiInsight: data.aiInsight || `Search synthesized successfully for "${query}". Deep correlation detected with our Theoretical & Applied science collections.`,
      books: scoredBooks,
      suggestedTag: data.suggestedTag || "Theoretical Physics"
    });

  } catch (error: any) {
    console.error("Gemini Search error, falling back to smart client search:", error.message);
    
    // Fallback logic
    const fallbackScoredBooks = catalogBooks.map(book => {
      let score = 50;
      const lowerQuery = query.toLowerCase();
      if (book.title.toLowerCase().includes(lowerQuery) || book.author.toLowerCase().includes(lowerQuery)) {
        score = 95;
      } else if (book.genre.toLowerCase().includes(lowerQuery) || book.description.toLowerCase().includes(lowerQuery)) {
        score = 80;
      } else {
        score = Math.floor(Math.random() * 30) + 55;
      }
      return { ...book, matchScore: score };
    }).sort((a, b) => b.matchScore - a.matchScore);

    res.json({
      aiInsight: `Synthesizing connections for "${query}". Our index matches multiple high-relevance curriculum guides.`,
      books: fallbackScoredBooks,
      suggestedTag: "Academic Theory"
    });
  }
});

// Interactive Librarian Chat endpoint
app.post("/api/chat", async (req, res) => {
  const { messages, role = "Librarian" } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required" });
  }

  try {
    const aiClient = getGeminiClient();
    
    const formattedMessages = messages.map((msg: any) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    const systemInstruction = role === "Librarian"
      ? `You are a highly intellectual, helpful, and courteous AI Librarian assistant for "SmartLibrary AI" named Dr. Julian Vance. 
You assist university researchers, professors, and students in finding academic research materials, synthesizing bibliographies, and giving deep scientific advice. 
You are speaking in a professional, warm, academic tone. Avoid generic AI introductory fluff. Keep answers concise, direct, and structured.`
      : `You are a friendly, hyper-intelligent student study-buddy and AI researcher at "SmartLibrary AI". 
You help Alex Johnson and other fellows stay on track with their Reading Streaks, summarize complex engineering/physics concepts, and outline drafts. 
Your tone is encouraging, modern, highly analytical, and clear.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedMessages.slice(-6), // Send last 6 messages to stay fast and fit token limit
      config: {
        systemInstruction
      }
    });

    res.json({ text: response.text || "I apologize, I am processing your inquiry and will have an answer shortly." });

  } catch (error: any) {
    console.error("Gemini Chat error, using fallback response:", error.message);
    res.json({ text: `Hello! I am currently running in offline assistant mode. How can I help you navigate the SmartLibrary academic archives or plan your thesis layout?` });
  }
});

// Start server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SmartLibrary AI server successfully running on http://localhost:${PORT}`);
  });
}

startServer();
