"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FlashcardProps {
  front: string;
  back: string;
}

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="perspective-1000 w-full max-w-xl aspect-[4/3] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          duration: 0.6 
        }}
        className="relative w-full h-full preserve-3d"
      >
        {/* Front */}
        <div className={cn(
          "absolute inset-0 backface-hidden glass rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center",
          "border-4 border-white/40 shadow-2xl transition-all duration-500 group-hover:shadow-primary/20 group-hover:-translate-y-2"
        )}>
          <span className="text-xs font-bold uppercase tracking-widest text-primary/60 mb-6 px-3 py-1 bg-primary/10 rounded-full">
            Question
          </span>
          <h3 className="text-3xl font-bold leading-tight tracking-tight">
            {front}
          </h3>
          <p className="mt-8 text-sm text-muted-foreground font-medium animate-pulse">
            Tap to reveal answer
          </p>
        </div>

        {/* Back */}
        <div className={cn(
          "absolute inset-0 backface-hidden glass rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center [transform:rotateY(180deg)]",
          "border-4 border-primary/20 bg-primary/5 shadow-2xl transition-all duration-500 group-hover:shadow-primary/20"
        )}>
          <span className="text-xs font-bold uppercase tracking-widest text-secondary/60 mb-6 px-3 py-1 bg-secondary/10 rounded-full">
            Answer
          </span>
          <p className="text-2xl font-medium leading-relaxed italic text-foreground/90">
            {back}
          </p>
          <p className="mt-8 text-sm text-muted-foreground font-medium opacity-50">
            Tap to flip back
          </p>
        </div>
      </motion.div>
    </div>
  );
}
