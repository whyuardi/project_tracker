"use client";

import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Building2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const projects = [
  { name: "Greenfield Residences", phase: "Phase 2 — Building A", progress: 60, status: "active", rooms: 50, workers: 10, location: "Jakarta, Indonesia", deadline: "Sep 30, 2026" },
  { name: "Sunset Tower", phase: "Phase 1 — Foundation", progress: 25, status: "active", rooms: 32, workers: 8, location: "Bali, Indonesia", deadline: "Dec 15, 2026" },
  { name: "Marina Bay Suites", phase: "Phase 3 — Finishing", progress: 92, status: "active", rooms: 28, workers: 6, location: "Surabaya, Indonesia", deadline: "Jul 31, 2026" },
  { name: "Highland Park", phase: "Planning", progress: 5, status: "upcoming", rooms: 45, workers: 0, location: "Bandung, Indonesia", deadline: "Mar 2027" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ProjectsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
            <p className="text-sm text-muted-foreground mt-1">All construction projects under management.</p>
          </div>
          <Button className="rounded-xl">New Project</Button>
        </div>

        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <motion.div key={project.name} variants={item}>
              <Card className="group border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 py-0 gap-0 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-base font-semibold group-hover:text-primary transition-colors">{project.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{project.phase}</p>
                    </div>
                    <Badge variant="secondary" className={cn("text-[10px] border-0 capitalize", project.status === "active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" : "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400")}>
                      {project.status}
                    </Badge>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Building2 className="w-3.5 h-3.5" /> {project.rooms} rooms
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Users className="w-3.5 h-3.5" /> {project.workers} workers
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" /> {project.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" /> {project.deadline}
                    </div>
                  </div>

                  <Link href="/" className="flex items-center gap-1 text-xs text-primary font-medium group-hover:gap-2 transition-all">
                    View Dashboard <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
