"use client";

import { motion } from "framer-motion";
import { Brain } from "lucide-react";

export default function LoadingPage() {
  return (
    <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-xl flex items-center justify-center">
      <div className="flex flex-col items-center">
        <div className="relative mb-8">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 360],
              borderColor: ["var(--primary)", "var(--secondary)", "var(--accent)", "var(--primary)"]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="w-24 h-24 border-4 rounded-3xl"
          />
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Brain className="w-10 h-10 text-primary" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-2xl font-black tracking-tight mb-2 uppercase">Generating Magic</h2>
          <div className="flex gap-1 justify-center">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                className="w-2 h-2 rounded-full bg-primary/40"
              />
            ))}
          </div>
          <p className="mt-6 text-sm font-bold text-muted-foreground uppercase tracking-[0.3em]">
            Curating your personal quiz...
          </p>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                scale: Math.random() * 0.5 + 0.5,
                opacity: 0
              }}
              animate={{ 
                y: ["0%", "100%"],
                opacity: [0, 0.2, 0]
              }}
              transition={{ 
                duration: Math.random() * 10 + 10, 
                repeat: Infinity,
                delay: Math.random() * 5
              }}
              className="absolute w-1 h-1 bg-primary rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
