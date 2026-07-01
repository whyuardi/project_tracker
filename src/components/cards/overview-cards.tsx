"use client";

import { motion } from "framer-motion";
import { Building2, CheckCircle2, Loader2, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface StatCard {
  label: string;
  value: number;
  total: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  trend: string;
  trendUp: boolean;
}

const stats: StatCard[] = [
  {
    label: "Total Rooms",
    value: 50,
    total: 50,
    icon: Building2,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-500/10",
    trend: "100%",
    trendUp: true,
  },
  {
    label: "Completed",
    value: 18,
    total: 50,
    icon: CheckCircle2,
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-500/10",
    trend: "+3 this week",
    trendUp: true,
  },
  {
    label: "In Progress",
    value: 22,
    total: 50,
    icon: Loader2,
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-500/10",
    trend: "44%",
    trendUp: true,
  },
  {
    label: "Pending",
    value: 10,
    total: 50,
    icon: Clock,
    color: "text-slate-500 dark:text-slate-400",
    bgColor: "bg-slate-50 dark:bg-slate-500/10",
    trend: "20%",
    trendUp: false,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function OverviewCards() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        const percentage = Math.round((stat.value / stat.total) * 100);

        return (
          <motion.div key={stat.label} variants={item}>
            <Card className="group relative overflow-hidden border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 cursor-pointer py-0 gap-0">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
                      stat.bgColor
                    )}
                  >
                    <Icon className={cn("w-5 h-5", stat.color)} />
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      stat.trendUp
                        ? "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10"
                        : "text-slate-500 bg-slate-50 dark:text-slate-400 dark:bg-slate-500/10"
                    )}
                  >
                    {stat.trend}
                  </span>
                </div>
                <div className="space-y-2">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">
                      {stat.value}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>{percentage}% of total</span>
                      <span>{stat.value}/{stat.total}</span>
                    </div>
                    <Progress
                      value={percentage}
                      className="h-1.5"
                    />
                  </div>
                </div>
              </CardContent>
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:to-primary/[0.02] transition-all duration-500" />
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
