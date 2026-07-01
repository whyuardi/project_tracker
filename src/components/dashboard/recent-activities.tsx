"use client";

import { motion } from "framer-motion";
import {
  LogIn,
  Camera,
  ClipboardCheck,
  Truck,
  TrendingUp,
  MessageSquare,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { activities } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const activityIcons: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  "check-in": { icon: LogIn, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-500/10" },
  photo: { icon: Camera, color: "text-violet-600", bg: "bg-violet-50 dark:bg-violet-500/10" },
  inspection: { icon: ClipboardCheck, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
  delivery: { icon: Truck, color: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-500/10" },
  progress: { icon: TrendingUp, color: "text-cyan-600", bg: "bg-cyan-50 dark:bg-cyan-500/10" },
  message: { icon: MessageSquare, color: "text-pink-600", bg: "bg-pink-50 dark:bg-pink-500/10" },
  alert: { icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50 dark:bg-red-500/10" },
};

function timeAgo(timestamp: string): string {
  const now = new Date("2026-07-01T13:00:00");
  const then = new Date(timestamp);
  const diffMs = now.getTime() - then.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);

  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${Math.floor(diffHr / 24)}d ago`;
}

export function RecentActivities() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Card className="border-border/50 py-0 gap-0">
        <CardHeader className="pt-5 px-5 pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">
              Recent Activity
            </CardTitle>
            <button className="text-xs text-primary hover:underline">
              View all
            </button>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <ScrollArea className="h-[360px] pr-3">
            <div className="space-y-1">
              {activities.map((activity, index) => {
                const config = activityIcons[activity.type] || activityIcons["progress"];
                const Icon = config.icon;
                return (
                  <div
                    key={activity.id}
                    className="group flex gap-3 rounded-xl p-2 hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="relative flex-shrink-0">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center",
                          config.bg
                        )}
                      >
                        <Icon className={cn("w-4 h-4", config.color)} />
                      </div>
                      {index < activities.length - 1 && (
                        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-px h-4 bg-border" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 py-0.5">
                      <p className="text-sm font-medium truncate">
                        {activity.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                        {activity.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Avatar className="w-4 h-4">
                          <AvatarFallback className="text-[7px] bg-muted">
                            {activity.userAvatar}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-[10px] text-muted-foreground">
                          {activity.user}
                        </span>
                        <span className="text-[10px] text-muted-foreground/60">
                          •
                        </span>
                        <span className="text-[10px] text-muted-foreground/60">
                          {timeAgo(activity.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </motion.div>
  );
}
