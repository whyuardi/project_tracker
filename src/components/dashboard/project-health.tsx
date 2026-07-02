"use client";

import { motion } from "framer-motion";
import { Shield, Clock, AlertTriangle, Layers, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { projectHealth } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

const riskColors = {
  low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  high: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  critical: "bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300",
};

export function ProjectHealth() {
  const { t } = useLanguage();
  const budgetPercentage = Math.round(
    (projectHealth.budgetUsed / projectHealth.budgetTotal) * 100
  );

  const getRiskLabel = (level: string) => {
    switch (level) {
      case "low": return t("Risiko Rendah", "Low Risk");
      case "medium": return t("Risiko Sedang", "Medium Risk");
      case "high": return t("Risiko Tinggi", "High Risk");
      case "critical": return t("Risiko Kritis", "Critical Risk");
      default: return level;
    }
  };

  const getStageLabel = (stage: string) => {
    if (stage === "Phase 2: Structure") return t("Fase 2: Struktur", "Phase 2: Structure");
    return stage;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card className="border-border/50 py-0 gap-0">
        <CardHeader className="pb-4 pt-5 px-5">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              {t("Kesehatan Proyek", "Project Health")}
            </CardTitle>
            <Badge
              className={cn(
                "text-[10px] border-0",
                riskColors[projectHealth.riskLevel]
              )}
            >
              {getRiskLabel(projectHealth.riskLevel)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 px-5 pb-5">
          {/* Overall Score */}
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32" cy="32" r="26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  className="text-muted/50"
                />
                <motion.circle
                  cx="32" cy="32" r="26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="text-primary"
                  strokeDasharray={`${2 * Math.PI * 26}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 26 }}
                  animate={{
                    strokeDashoffset:
                      2 * Math.PI * 26 * (1 - projectHealth.overallScore / 100),
                  }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold">
                  {projectHealth.overallScore}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{t("Skor Keseluruhan", "Overall Score")}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {t("Berdasarkan metrik linimasa, anggaran, dan kualitas", "Based on timeline, budget, and quality metrics")}
              </p>
            </div>
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> {t("Status Anggaran", "Budget Status")}
              </span>
              <span className="font-medium">
                ${(projectHealth.budgetUsed / 1_000_000).toFixed(2)}M / $
                {(projectHealth.budgetTotal / 1_000_000).toFixed(1)}M
              </span>
            </div>
            <Progress value={budgetPercentage} className="h-2" />
            <p className="text-[10px] text-muted-foreground">
              {budgetPercentage}% {t("anggaran terpakai", "of budget utilized")}
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {t("Kepatuhan Linimasa", "Timeline Adherence")}
              </span>
              <span className="font-medium">
                {projectHealth.timelineAdherence}%
              </span>
            </div>
            <Progress
              value={projectHealth.timelineAdherence}
              className="h-2"
            />
          </div>

          {/* Current Stage */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> {t("Tahap Saat Ini", "Current Stage")}
            </span>
            <span className="text-xs font-medium text-primary">
              {getStageLabel(projectHealth.currentStage)}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
