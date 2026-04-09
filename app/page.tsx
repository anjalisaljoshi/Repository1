"use client";

import { motion } from "framer-motion";
import { Upload, ArrowRight, Brain, BookOpen, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [text, setText] = useState("");
  const [tagline, setTagline] = useState("");
  const fullTagline = "Learn any topic with fun";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTagline(fullTagline.slice(0, i));
      i++;
      if (i > fullTagline.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 lg:p-24 relative overflow-hidden">
      {/* Hero Icons */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/4 left-1/4"
        >
          <Brain className="w-12 h-12 text-primary" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/3"
        >
          <BookOpen className="w-10 h-10 text-secondary" />
        </motion.div>
        <motion.div 
          animate={{ x: [0, 20, 0], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/3 right-1/4"
        >
          <Layers className="w-14 h-14 text-accent" />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h1 className="text-6xl lg:text-8xl font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/50">
          Quizzy AI
        </h1>
        <p className="text-xl lg:text-2xl text-muted-foreground font-medium h-8">
          {tagline}<span className="animate-pulse">|</span>
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-3xl glass p-8 rounded-[3rem] p-1.5"
      >
        <div className="bg-background/40 backdrop-blur-2xl rounded-[2.8rem] p-8 border border-white/40 shadow-inner">
          <div className="relative group rounded-3xl overflow-hidden mb-8">
            <Textarea
              placeholder="Drop your notes here or paste text..."
              className="min-h-[200px] border-dashed border-2 bg-background/50 border-border/50 focus-visible:ring-primary/20 focus-visible:border-primary/50 text-xl p-8 rounded-3xl transition-all duration-500 hover:glow"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 pointer-events-none rounded-3xl transition-all duration-500" />
            {!text && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-20">
                <Upload className="w-12 h-12 mb-4" />
                <p className="text-sm font-medium">Click to upload or drag & drop</p>
              </div>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex gap-4 p-2 bg-muted/40 rounded-2xl w-full md:w-auto">
              <Button 
                variant="ghost" 
                className="flex-1 md:flex-none rounded-xl font-bold px-8 hover:bg-background/80 hover:scale-105 transition-all"
              >
                Quiz
              </Button>
              <Button 
                variant="ghost" 
                className="flex-1 md:flex-none rounded-xl font-bold px-8 hover:bg-background/80 hover:scale-105 transition-all"
              >
                Flash card
              </Button>
            </div>

            <div className="flex gap-4 items-center w-full md:w-auto">
              <Select defaultValue="10">
                <SelectTrigger className="w-[100px] h-12 rounded-xl bg-background/50 border-none font-bold">
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="8">8 Qs</SelectItem>
                  <SelectItem value="10">10 Qs</SelectItem>
                  <SelectItem value="12">12 Qs</SelectItem>
                </SelectContent>
              </Select>

              <Link href="/quiz" className="flex-1 md:flex-none">
                <Button size="icon" className="w-16 h-16 rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all bg-primary hover:bg-primary/90 text-primary-foreground group">
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ArrowRight className="w-8 h-8" />
                  </motion.div>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
