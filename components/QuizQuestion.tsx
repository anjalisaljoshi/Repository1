"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuizQuestionProps {
  question: string;
  options: string[];
  selectedOption?: string;
  correctOption?: string;
  onSelect: (option: string) => void;
}

export function QuizQuestion({ question, options, selectedOption, correctOption, onSelect }: QuizQuestionProps) {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass p-8 rounded-3xl"
      >
        <h2 className="text-2xl font-semibold leading-snug tracking-tight text-center">
          {question}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option, index) => {
          const isSelected = selectedOption === option;
          const isCorrect = correctOption === option;
          const isWrong = isSelected && correctOption && !isCorrect;

          return (
            <motion.button
              key={option}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(option)}
              className={cn(
                "relative group p-6 rounded-2xl text-left transition-all duration-300 border-2 overflow-hidden",
                "glass bg-card/40 border-border/50 hover:border-primary/50 hover:shadow-lg",
                isSelected && !correctOption && "border-primary bg-primary/5 ring-2 ring-primary/20",
                isCorrect && "border-green-500 bg-green-50/50 dark:bg-green-500/10",
                isWrong && "border-red-500 bg-red-50/50 dark:bg-red-500/10"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors",
                  isSelected ? "bg-primary border-primary text-primary-foreground" : "border-border group-hover:border-primary/50"
                )}>
                  {isCorrect ? <Check className="w-4 h-4" /> : isWrong ? <X className="w-4 h-4" /> : String.fromCharCode(65 + index)}
                </div>
                <span className="text-lg font-medium pt-0.5">{option}</span>
              </div>
              
              {isSelected && (
                <motion.div
                  layoutId="selection-glow"
                  className="absolute inset-0 bg-primary/5 -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
