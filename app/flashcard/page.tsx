"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Brain, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Flashcard } from "@/components/Flashcard";
import { cn } from "@/lib/utils";
import Link from "next/link";

const mockFlashcards = [
  { id: 1, front: "What is Next.js?", back: "A React framework for building full-stack web applications." },
  { id: 2, front: "What is Tailwind CSS?", back: "A utility-first CSS framework for rapid UI development." },
  { id: 3, front: "What is Framer Motion?", back: "An open-source motion library for React." },
  { id: 4, front: "What are Server Components?", back: "Components that execute strictly on the server for better performance." },
  { id: 5, front: "What is Shadcn/UI?", back: "A collection of re-usable components built with Radix UI and Tailwind." },
];

export default function FlashcardPage() {
  const [currentIdx, setCurrentIdx] = useState(0);

  return (
    <div className="min-h-screen flex flex-col p-8 lg:p-12">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col pt-12">
        <div className="flex items-center justify-between mb-12">
          <Link href="/">
            <Button variant="ghost" className="gap-2 rounded-xl group">
              <Home className="w-4 h-4" />
              <span className="group-hover:translate-x-1 transition-transform">Home</span>
            </Button>
          </Link>
          
          <div className="flex bg-muted/30 p-1.5 rounded-2xl gap-1">
            {mockFlashcards.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={cn(
                  "w-10 h-10 rounded-xl font-bold transition-all relative",
                  currentIdx === i ? "text-primary-foreground" : "text-muted-foreground hover:bg-muted/50"
                )}
              >
                {currentIdx === i && (
                  <motion.div
                    layoutId="tab-bg"
                    className="absolute inset-0 bg-primary rounded-xl -z-10 shadow-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {i + 1}
              </button>
            ))}
          </div>

          <Link href="/quiz">
            <Button variant="secondary" className="gap-2 rounded-xl border border-secondary shadow-lg hover:scale-105 active:scale-95 transition-all">
              <Brain className="w-4 h-4" />
              <span>Switch Quiz</span>
            </Button>
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center py-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotateX: 10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full flex justify-center"
            >
              <Flashcard
                front={mockFlashcards[currentIdx].front}
                back={mockFlashcards[currentIdx].back}
              />
            </motion.div>
          </AnimatePresence>

          <p className="mt-12 text-muted-foreground font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Use arrow keys or click to flip
          </p>
        </div>

        <div className="flex justify-between items-center py-8 px-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
            disabled={currentIdx === 0}
            className="gap-3 h-16 px-10 rounded-3xl font-black border-2 border-border/50 hover:bg-muted/50 transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
            PREV
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => setCurrentIdx(Math.min(mockFlashcards.length - 1, currentIdx + 1))}
            disabled={currentIdx === mockFlashcards.length - 1}
            className="gap-3 h-16 px-10 rounded-3xl font-black border-2 border-border/50 hover:bg-muted/50 transition-all"
          >
            NEXT
            <ArrowRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
