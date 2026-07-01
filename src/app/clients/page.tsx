"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Building2, MessageSquare, ExternalLink } from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { clients, rooms } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ClientsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Clients</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Client overview with real-time progress visibility.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          {clients.map((client) => {
            // Get client rooms
            const clientRooms = rooms.filter((r) =>
              client.rooms.includes(r.roomNumber)
            );
            const avgProgress =
              clientRooms.length > 0
                ? Math.round(
                    clientRooms.reduce((sum, r) => sum + r.progress, 0) /
                      clientRooms.length
                  )
                : 0;
            const completedRooms = clientRooms.filter(
              (r) => r.status === "completed"
            ).length;

            return (
              <motion.div key={client.id} variants={item}>
                <Card className="group border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 py-0 gap-0">
                  <CardContent className="p-5">
                    {/* Client Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <Avatar className="w-12 h-12 border-2 border-primary/20">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                          {client.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold truncate">
                          {client.name}
                        </h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Building2 className="w-3 h-3" />
                          {client.company}
                        </p>
                      </div>
                    </div>

                    {/* Progress Section */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          Overall Progress
                        </span>
                        <span className="text-lg font-bold text-primary">
                          {avgProgress}%
                        </span>
                      </div>
                      <Progress value={avgProgress} className="h-2" />
                    </div>

                    {/* Room Stats */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <div className="text-center rounded-lg bg-muted/50 py-2">
                        <p className="text-lg font-bold">{clientRooms.length}</p>
                        <p className="text-[10px] text-muted-foreground">Rooms</p>
                      </div>
                      <div className="text-center rounded-lg bg-emerald-50 dark:bg-emerald-500/10 py-2">
                        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                          {completedRooms}
                        </p>
                        <p className="text-[10px] text-muted-foreground">Done</p>
                      </div>
                      <div className="text-center rounded-lg bg-amber-50 dark:bg-amber-500/10 py-2">
                        <p className="text-lg font-bold text-amber-600 dark:text-amber-400">
                          {clientRooms.length - completedRooms}
                        </p>
                        <p className="text-[10px] text-muted-foreground">Active</p>
                      </div>
                    </div>

                    {/* Room badges */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {clientRooms.map((room) => (
                        <Badge
                          key={room.id}
                          variant="secondary"
                          className={cn(
                            "text-[10px] border-0",
                            room.status === "completed"
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                              : room.status === "in-progress"
                              ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                              : "bg-slate-100 text-slate-600 dark:bg-slate-500/10 dark:text-slate-400"
                          )}
                        >
                          Room {room.roomNumber}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-3 border-t border-border">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 rounded-xl text-xs h-8"
                      >
                        <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                        Message
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 rounded-xl text-xs h-8"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        View Details
                      </Button>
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
