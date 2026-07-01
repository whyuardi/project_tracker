"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { workers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const availabilityConfig = {
  available: { label: "Available", color: "bg-emerald-500", textColor: "text-emerald-600 dark:text-emerald-400" },
  busy: { label: "Busy", color: "bg-amber-500", textColor: "text-amber-600 dark:text-amber-400" },
  offline: { label: "Offline", color: "bg-slate-400", textColor: "text-slate-500 dark:text-slate-400" },
  "on-leave": { label: "On Leave", color: "bg-red-500", textColor: "text-red-600 dark:text-red-400" },
};

export function WorkerCard({ worker }: { worker: typeof workers[0] }) {
  const config = availabilityConfig[worker.availability];

  return (
    <div className="group flex items-center gap-3 rounded-xl p-3 hover:bg-muted/50 border border-transparent hover:border-border/50 transition-all duration-200 cursor-pointer">
      <div className="relative flex-shrink-0">
        <Avatar className="w-10 h-10 border-2 border-background">
          <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
            {worker.avatar}
          </AvatarFallback>
        </Avatar>
        <span
          className={cn(
            "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card",
            config.color
          )}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium truncate">{worker.name}</p>
          <span className={cn("text-[10px] font-medium", config.textColor)}>
            {config.label}
          </span>
        </div>
        <p className="text-xs text-muted-foreground truncate">
          {worker.role} • {worker.currentRoom}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <Progress value={worker.todayProgress} className="h-1 flex-1" />
          <span className="text-[10px] text-muted-foreground font-medium">
            {worker.todayProgress}%
          </span>
        </div>
      </div>
    </div>
  );
}

export function WorkerStatus() {
  const activeWorkers = workers.filter((w) => w.availability !== "offline");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card className="border-border/50 py-0 gap-0">
        <CardHeader className="pt-5 px-5 pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">
              Worker Status
            </CardTitle>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              {activeWorkers.length} active
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <div className="space-y-1">
            {workers.slice(0, 5).map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
          <button className="w-full mt-3 text-xs text-primary hover:underline text-center py-1">
            View all workers →
          </button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
