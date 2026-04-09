"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Layers, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QuizQuestion } from "@/components/QuizQuestion";
import Link from "next/link";

const mockQuestions = [
  {
    id: 1,
    question: "What is the primary benefit of using Next.js App Router?",
    options: ["Client-side Only Rendering", "Server Components by Default", "No CSS Support", "Manual Routing Only"],
    correct: "Server Components by Default"
  },
  {
    id: 2,
    question: "Which Tailwind version introduced CSS-first configuration?",
    options: ["v1", "v2", "v3", "v4"],
    correct: "v4"
  },
  {
    id: 3,
    question: "How do you define a dynamic route in Next.js?",
    options: ["Using parentheses (slug)", "Using brackets [slug]", "Using dots ...slug", "Using underscores _slug"],
    correct: "Using brackets [slug]"
  }
];

export default function QuizPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, string>>({});
  const progress = ((currentIdx + 1) / mockQuestions.length) * 100;

  const handleNext = () => {
    if (currentIdx < mockQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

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
          
          <div className="flex-1 max-w-md px-12">
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 px-1">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3 rounded-full bg-muted/30" />
          </div>

          <Link href="/flashcard">
            <Button variant="secondary" className="gap-2 rounded-xl border border-secondary shadow-lg hover:scale-105 active:scale-95 transition-all">
              <Layers className="w-4 h-4" />
              <span>Switch Flash</span>
            </Button>
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center py-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <QuizQuestion
                question={mockQuestions[currentIdx].question}
                options={mockQuestions[currentIdx].options}
                selectedOption={selectedOptions[mockQuestions[currentIdx].id]}
                onSelect={(opt) => setSelectedOptions({ ...selectedOptions, [mockQuestions[currentIdx].id]: opt })}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-between items-center py-8">
          <Button
            variant="ghost"
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="gap-2 h-14 px-8 rounded-2xl font-bold"
          >
            <ArrowLeft className="w-5 h-5" />
            Previous
          </Button>

          <div className="text-sm font-bold text-muted-foreground bg-muted/30 px-4 py-2 rounded-full">
            {currentIdx + 1} of {mockQuestions.length}
          </div>

          {currentIdx === mockQuestions.length - 1 ? (
            <Link href="/results">
              <Button className="gap-2 h-14 px-10 rounded-2xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:scale-105 transition-all">
                Finish Quiz
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          ) : (
            <Button
              onClick={handleNext}
              className="gap-2 h-14 px-10 rounded-2xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:scale-105 transition-all"
            >
              Next
              <ArrowRight className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
