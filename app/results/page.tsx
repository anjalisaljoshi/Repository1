"use client";

import { motion } from "framer-motion";
import { Home, RotateCcw, CheckCircle2, XCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreCircle } from "@/components/ScoreCircle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

const mockResults = [
  {
    id: 1,
    question: "What is the primary benefit of using Next.js App Router?",
    answer: "Server Components by Default",
    isCorrect: true,
    explanation: "Server components allow code to execute on the server, reducing the javascript bundle sent to the client and improving performance."
  },
  {
    id: 2,
    question: "Which Tailwind version introduced CSS-first configuration?",
    answer: "v4",
    isCorrect: true,
    explanation: "Tailwind CSS v4 moved configuration into CSS variables, simplifying the build process and integration."
  },
  {
    id: 3,
    question: "How do you define a dynamic route in Next.js?",
    answer: "Using dots ...slug",
    isCorrect: false,
    correctAnswer: "Using brackets [slug]",
    explanation: "Dynamic routes are defined by wrapping a directory name in brackets, like [slug] or [id]."
  }
];

export default function ResultsPage() {
  const score = mockResults.filter(r => r.isCorrect).length;
  const total = mockResults.length;

  return (
    <div className="min-h-screen flex flex-col p-8 lg:p-12">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col pt-12">
        <div className="flex items-center justify-between mb-16">
          <Link href="/">
            <Button variant="ghost" className="gap-2 rounded-xl group">
              <Home className="w-4 h-4" />
              <span className="group-hover:translate-x-1 transition-transform">Home</span>
            </Button>
          </Link>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic">Quiz Results</h1>
          <div className="w-20" /> {/* Spacer */}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="glass p-12 rounded-[3rem] mb-12 flex flex-col items-center bg-gradient-to-b from-card/80 to-card/20"
        >
          <ScoreCircle score={score} total={total} />
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="mt-8 text-center"
          >
            <h2 className="text-2xl font-bold mb-2">Excellent Work!</h2>
            <p className="text-muted-foreground font-medium">You've mastered these concepts. Ready for more?</p>
          </motion.div>
        </motion.div>

        <div className="space-y-6 mb-12">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground px-4">Review Session</h3>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {mockResults.map((result, idx) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2 + idx * 0.1 }}
              >
                <AccordionItem value={String(result.id)} className="border-none glass rounded-3xl overflow-hidden px-6">
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex items-center gap-4 text-left">
                      {result.isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-500 shrink-0" />
                      )}
                      <span className="font-bold tracking-tight text-lg line-clamp-1">{result.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-8 pt-2">
                    <div className="space-y-4 pl-10 border-l-2 border-border/50 ml-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Your Answer</p>
                        <p className={cn("text-lg font-medium", result.isCorrect ? "text-green-600/80 dark:text-green-400/80" : "text-red-600/80 dark:text-red-400/80")}>
                          {result.answer}
                        </p>
                      </div>
                      {!result.isCorrect && (
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Correct Answer</p>
                          <p className="text-lg font-bold text-foreground">
                            {result.correctAnswer}
                          </p>
                        </div>
                      )}
                      <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Explanation</p>
                        <p className="text-foreground/80 leading-relaxed font-medium">
                          {result.explanation}
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>

        <div className="flex justify-center pb-24">
          <Link href="/quiz">
            <Button size="lg" className="h-16 px-12 rounded-[2rem] gap-3 font-black bg-primary text-primary-foreground shadow-2xl hover:scale-105 active:scale-95 transition-all group">
              <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
              RETRY QUIZ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
