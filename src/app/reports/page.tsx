"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Camera,
  CheckCircle2,
  Clock,
  Calendar,
  Download,
  FileBarChart,
  BarChart3,
  PieChart,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { monthlyProgressData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const reportCards = [
  { label: "Today's Progress", value: "3 rooms", sub: "Updated today", icon: TrendingUp, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
  { label: "Weekly Progress", value: "8 rooms", sub: "+2 from last week", icon: BarChart3, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  { label: "Monthly Progress", value: "18 rooms", sub: "June 2026", icon: PieChart, color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-500/10" },
  { label: "Total Photos", value: "247", sub: "+12 this week", icon: Camera, color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50 dark:bg-pink-500/10" },
  { label: "Completed Tasks", value: "342", sub: "All workers combined", icon: CheckCircle2, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
  { label: "Pending Tasks", value: "58", sub: "Across all rooms", icon: Clock, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/10" },
];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-card border border-border rounded-xl px-3 py-2 shadow-xl text-xs">
      <p className="font-medium">{label}</p>
      <p className="text-muted-foreground">Completed: <span className="text-foreground font-medium">{payload[0]?.value}</span></p>
    </div>
  );
}

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Comprehensive project analytics and reporting.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl text-sm">
              <Calendar className="w-4 h-4 mr-2" /> Date Range
            </Button>
            <Button className="rounded-xl text-sm">
              <Download className="w-4 h-4 mr-2" /> Export Report
            </Button>
          </div>
        </div>

        {/* Report Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {reportCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div key={card.label} variants={item}>
                <Card className="border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 group py-0 gap-0">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {card.label}
                        </p>
                        <p className="text-2xl font-bold tracking-tight">
                          {card.value}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {card.sub}
                        </p>
                      </div>
                      <div
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
                          card.bg
                        )}
                      >
                        <Icon className={cn("w-5 h-5", card.color)} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Monthly Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-border/50 py-0 gap-0">
            <CardHeader className="pt-5 px-5 pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">
                  Monthly Room Completions
                </CardTitle>
                <Tabs defaultValue="6m">
                  <TabsList className="h-7">
                    <TabsTrigger value="3m" className="text-[10px] h-5 px-2">
                      3M
                    </TabsTrigger>
                    <TabsTrigger value="6m" className="text-[10px] h-5 px-2">
                      6M
                    </TabsTrigger>
                    <TabsTrigger value="1y" className="text-[10px] h-5 px-2">
                      1Y
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyProgressData}>
                    <defs>
                      <linearGradient
                        id="monthlyGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#16a34a"
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="95%"
                          stopColor="#16a34a"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="var(--border)"
                      strokeOpacity={0.5}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{
                        fontSize: 11,
                        fill: "var(--muted-foreground)",
                      }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      tick={{
                        fontSize: 11,
                        fill: "var(--muted-foreground)",
                      }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#16a34a"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#monthlyGradient)"
                      name="Completed"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="border-border/50 py-0 gap-0">
            <CardHeader className="pt-5 px-5 pb-3">
              <CardTitle className="text-sm font-semibold">
                Project Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <div className="space-y-4">
                {[
                  { label: "Overall Completion", value: 60, color: "bg-primary" },
                  { label: "Budget Utilization", value: 52, color: "bg-blue-500" },
                  { label: "Timeline Adherence", value: 87, color: "bg-emerald-500" },
                  { label: "Worker Efficiency", value: 78, color: "bg-violet-500" },
                  { label: "Quality Score", value: 91, color: "bg-amber-500" },
                ].map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{metric.label}</span>
                      <span className="font-medium">{metric.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className={cn("h-full rounded-full", metric.color)}
                        initial={{ width: 0 }}
                        animate={{ width: `${metric.value}%` }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
