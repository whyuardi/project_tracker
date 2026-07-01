"use client";

import { motion } from "framer-motion";
import {
  Bell,
  ClipboardCheck,
  AlertTriangle,
  MessageSquare,
  Clock,
  Package,
  CheckCircle2,
  Check,
  MoreHorizontal,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const typeIcons: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  inspection: { icon: ClipboardCheck, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-500/10" },
  absence: { icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-500/10" },
  message: { icon: MessageSquare, color: "text-violet-600", bg: "bg-violet-50 dark:bg-violet-500/10" },
  delay: { icon: Clock, color: "text-red-600", bg: "bg-red-50 dark:bg-red-500/10" },
  material: { icon: Package, color: "text-cyan-600", bg: "bg-cyan-50 dark:bg-cyan-500/10" },
  completion: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
};

const priorityBadge: Record<string, string> = {
  urgent: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  high: "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  medium: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  low: "bg-slate-100 text-slate-600 dark:bg-slate-500/10 dark:text-slate-400",
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0 },
};

export default function NotificationsPage() {
  const unread = notifications.filter((n) => !n.read);
  const read = notifications.filter((n) => n.read);

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Stay updated on project activities and alerts.
            </p>
          </div>
          <Button variant="outline" size="sm" className="rounded-xl text-xs">
            <Check className="w-3.5 h-3.5 mr-1.5" /> Mark all read
          </Button>
        </div>

        <Tabs defaultValue="all">
          <TabsList className="rounded-xl">
            <TabsTrigger value="all" className="rounded-lg text-xs">All ({notifications.length})</TabsTrigger>
            <TabsTrigger value="unread" className="rounded-lg text-xs">Unread ({unread.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-4">
            <motion.div variants={container} initial="hidden" animate="show" className="space-y-2">
              {notifications.map((notif) => (
                <NotifCard key={notif.id} notif={notif} />
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="unread" className="mt-4">
            <motion.div variants={container} initial="hidden" animate="show" className="space-y-2">
              {unread.map((notif) => (
                <NotifCard key={notif.id} notif={notif} />
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

function NotifCard({ notif }: { notif: typeof notifications[0] }) {
  const config = typeIcons[notif.type] || typeIcons.message;
  const Icon = config.icon;

  return (
    <motion.div variants={item}>
      <Card className={cn("border-border/50 hover:shadow-md transition-all duration-200 cursor-pointer py-0 gap-0", !notif.read && "border-l-2 border-l-primary")}>
        <CardContent className="p-4">
          <div className="flex gap-3">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", config.bg)}>
              <Icon className={cn("w-5 h-5", config.color)} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium">{notif.title}</h3>
                    {!notif.read && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{notif.description}</p>
                </div>
                <Badge variant="secondary" className={cn("text-[10px] border-0 capitalize flex-shrink-0", priorityBadge[notif.priority])}>
                  {notif.priority}
                </Badge>
              </div>
              <p className="text-[10px] text-muted-foreground/70 mt-2">
                {new Date(notif.timestamp).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
