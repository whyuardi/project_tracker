"use client";

import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rooms } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const phases = [
  { name: "Planning", key: "planning", color: "bg-slate-400" },
  { name: "Cleaning", key: "cleaning", color: "bg-blue-400" },
  { name: "Construction", key: "construction", color: "bg-amber-500" },
  { name: "Electrical", key: "electrical", color: "bg-yellow-500" },
  { name: "Mechanical", key: "mechanical", color: "bg-orange-500" },
  { name: "Interior", key: "interior", color: "bg-violet-500" },
  { name: "Painting", key: "painting", color: "bg-pink-500" },
  { name: "Finishing", key: "finishing", color: "bg-cyan-500" },
  { name: "Inspection", key: "inspection", color: "bg-indigo-500" },
  { name: "Completed", key: "completed", color: "bg-emerald-500" },
] as const;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function ConstructionPage() {
  return (
    <DashboardLayout>
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Construction Phases</h1>
          <p className="text-sm text-muted-foreground mt-1">Track rooms by their current construction phase.</p>
        </div>

        {/* Phase Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {phases.map((phase) => {
            const count = rooms.filter((r) => r.currentPhase === phase.key).length;
            return (
              <Card key={phase.key} className="border-border/50 py-0 gap-0">
                <CardContent className="p-4 text-center">
                  <div className={cn("w-3 h-3 rounded-full mx-auto mb-2", phase.color)} />
                  <p className="text-lg font-bold">{count}</p>
                  <p className="text-[10px] text-muted-foreground">{phase.name}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Kanban-style board */}
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
          {phases.map((phase) => {
            const phaseRooms = rooms.filter((r) => r.currentPhase === phase.key);
            if (phaseRooms.length === 0) return null;

            return (
              <motion.div key={phase.key} variants={item}>
                <Card className="border-border/50 py-0 gap-0">
                  <CardHeader className="pt-4 px-5 pb-3">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-2.5 h-2.5 rounded-full", phase.color)} />
                      <CardTitle className="text-sm font-semibold">{phase.name}</CardTitle>
                      <Badge variant="secondary" className="text-[10px] border-0 ml-1">
                        {phaseRooms.length}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="px-5 pb-4">
                    <div className="flex flex-wrap gap-2">
                      {phaseRooms.map((room) => (
                        <div
                          key={room.id}
                          className="flex items-center gap-2 rounded-xl bg-muted/50 hover:bg-muted px-3 py-2 transition-colors cursor-pointer"
                        >
                          <span className="text-sm font-medium">R{room.roomNumber}</span>
                          <Progress value={room.progress} className="h-1 w-12" />
                          <span className="text-[10px] text-muted-foreground">{room.progress}%</span>
                        </div>
                      ))}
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
