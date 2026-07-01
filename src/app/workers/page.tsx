"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle2, MoreHorizontal } from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { workers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const availabilityConfig = {
  available: { label: "Available", dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" },
  busy: { label: "Busy", dot: "bg-amber-500", badge: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400" },
  offline: { label: "Offline", dot: "bg-slate-400", badge: "bg-slate-100 text-slate-600 dark:bg-slate-500/10 dark:text-slate-400" },
  "on-leave": { label: "On Leave", dot: "bg-red-500", badge: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400" },
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function WorkersPage() {
  return (
    <DashboardLayout>
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Workers</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage and track your construction team members.
            </p>
          </div>
          <Button className="rounded-xl">Add Worker</Button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Workers", value: workers.length, color: "text-blue-600" },
            { label: "Available", value: workers.filter(w => w.availability === "available").length, color: "text-emerald-600" },
            { label: "Busy", value: workers.filter(w => w.availability === "busy").length, color: "text-amber-600" },
            { label: "Offline", value: workers.filter(w => w.availability === "offline" || w.availability === "on-leave").length, color: "text-slate-500" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-card border border-border/50 p-4">
              <p className={cn("text-2xl font-bold", stat.color)}>{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Worker cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          {workers.map((worker) => {
            const config = availabilityConfig[worker.availability];
            return (
              <motion.div key={worker.id} variants={item}>
                <Card className="group border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 py-0 gap-0">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="w-12 h-12 border-2 border-background">
                            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                              {worker.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <span className={cn("absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-card", config.dot)} />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold">{worker.name}</h3>
                          <p className="text-xs text-muted-foreground">{worker.role}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className={cn("text-[10px] border-0", config.badge)}>
                        {config.label}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div className="rounded-xl bg-muted/50 p-3 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Current Task</span>
                          <span className="font-medium">{worker.currentTask}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Location</span>
                          <span className="font-medium">{worker.currentRoom}</span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Today&apos;s Progress</span>
                          <span className="font-medium">{worker.todayProgress}%</span>
                        </div>
                        <Progress value={worker.todayProgress} className="h-1.5" />
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                          <span>{worker.completedTasks} tasks completed</span>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-lg">
                            <Mail className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-lg">
                            <Phone className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
