"use client";

import { History, UserCircle, PlusCircle, Bookmark, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const mockHistory = [
  { id: 1, title: "Next.js 15 Features", date: "2 mins ago" },
  { id: 2, title: "Tailwind CSS v4 Guide", date: "1 hour ago" },
  { id: 3, title: "Modern Design Patterns", date: "Yesterday" },
];

export function Sidebar() {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-border/50 bg-background/50 backdrop-blur-xl flex flex-col p-4 z-50">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <span className="text-primary-foreground font-bold">Q</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight">Quizzy AI</h1>
      </div>

      <Button variant="outline" className="w-full justify-start gap-2 mb-8 border-dashed border-2 hover:bg-primary/5 transition-all duration-300">
        <PlusCircle className="w-4 h-4" />
        <span>New Session</span>
      </Button>

      <div className="flex-1 overflow-y-auto space-y-6">
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-2 mb-3 flex items-center gap-2">
            <History className="w-3 h-3" />
            History
          </h2>
          <div className="space-y-1">
            {mockHistory.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "group px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-300 flex flex-col",
                  activeId === item.id 
                    ? "bg-primary/10 border-l-4 border-primary shadow-sm" 
                    : "hover:bg-muted/50 border-l-4 border-transparent"
                )}
              >
                <span className={cn(
                  "text-sm font-medium transition-colors",
                  activeId === item.id ? "text-primary" : "text-foreground/80 group-hover:text-foreground"
                )}>
                  {item.title}
                </span>
                <span className="text-[10px] text-muted-foreground mt-1">{item.date}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-2 mb-3">Library</h2>
          <div className="space-y-1">
            <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl hover:bg-muted/50">
              <Bookmark className="w-4 h-4" />
              Saved
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl hover:bg-muted/50">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-border/50">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="p-3 rounded-2xl bg-muted/30 flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center border border-white/20">
            <UserCircle className="w-6 h-6 text-foreground/70" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">Alex Chen</p>
            <p className="text-[10px] text-muted-foreground truncate">alex@quizzy.ai</p>
          </div>
          <LogOut className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>
      </div>
    </aside>
  );
}
