"use client";

import { motion } from "framer-motion";
import {
  Plus,
  Camera,
  FileBarChart,
  UserPlus,
  ArrowUpCircle,
  CalendarCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

const actions = [
  { label: "Add Room", icon: Plus, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", hoverBg: "hover:bg-blue-50 dark:hover:bg-blue-500/10" },
  { label: "Upload Photo", icon: Camera, color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-500/10", hoverBg: "hover:bg-violet-50 dark:hover:bg-violet-500/10" },
  { label: "Generate Report", icon: FileBarChart, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10", hoverBg: "hover:bg-emerald-50 dark:hover:bg-emerald-500/10" },
  { label: "Assign Worker", icon: UserPlus, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/10", hoverBg: "hover:bg-amber-50 dark:hover:bg-amber-500/10" },
  { label: "Update Progress", icon: ArrowUpCircle, color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-50 dark:bg-cyan-500/10", hoverBg: "hover:bg-cyan-50 dark:hover:bg-cyan-500/10" },
  { label: "Schedule Inspection", icon: CalendarCheck, color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50 dark:bg-pink-500/10", hoverBg: "hover:bg-pink-50 dark:hover:bg-pink-500/10" },
];

export function QuickActions() {
  const { t } = useLanguage();

  const getTranslatedLabel = (label: string) => {
    switch (label) {
      case "Add Room": return t("Tambah Ruangan", "Add Room");
      case "Upload Photo": return t("Unggah Foto", "Upload Photo");
      case "Generate Report": return t("Buat Laporan", "Generate Report");
      case "Assign Worker": return t("Tugaskan Pekerja", "Assign Worker");
      case "Update Progress": return t("Perbarui Progres", "Update Progress");
      case "Schedule Inspection": return t("Jadwalkan Inspeksi", "Schedule Inspection");
      default: return label;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card className="border-border/50 py-0 gap-0">
        <CardHeader className="pt-5 px-5 pb-3">
          <CardTitle className="text-sm font-semibold">{t("Aksi Cepat", "Quick Actions")}</CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <div className="grid grid-cols-2 gap-2">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium",
                    "border border-transparent hover:border-border/50",
                    "transition-all duration-200 group cursor-pointer",
                    action.hoverBg
                  )}
                >
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-110",
                      action.bg
                    )}
                  >
                    <Icon className={cn("w-4 h-4", action.color)} />
                  </div>
                  <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                    {getTranslatedLabel(action.label)}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
