"use client";

import { motion } from "framer-motion";
import { TrendingUp, Calendar, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/use-language";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 via-emerald-500 to-green-400 p-6 md:p-8 text-white animate-gradient"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/20 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/10 translate-y-1/3 -translate-x-1/4" />
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Left content */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge className="bg-white/20 text-white border-white/20 hover:bg-white/30 text-xs backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-green-300 mr-1.5 animate-pulse" />
              {t("Proyek Aktif", "Active Project")}
            </Badge>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Greenfield Residences
          </h1>
          <p className="text-white/80 text-sm max-w-md">
            {t("Fase 2, Gedung A — 50 kamar hunian dalam pengawasan aktif. Pantau progres, kelola pekerja, dan selesaikan tepat waktu.", 
               "Phase 2, Building A — 50 residential rooms under active monitoring. Track progress, manage workers, and deliver on time.")}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <div className="flex items-center gap-1.5 text-sm text-white/90">
              <Calendar className="w-4 h-4" />
              <span>{t("Estimasi selesai: 30 Sep 2026", "Est. completion: Sep 30, 2026")}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-white/90">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t("18 dari 50 kamar selesai", "18 of 50 rooms completed")}</span>
            </div>
          </div>
        </div>

        {/* Right - Progress ring */}
        <div className="flex items-center gap-6">
          <div className="relative w-32 h-32 flex-shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60" cy="60" r="52"
                fill="none" stroke="white" strokeWidth="8" opacity="0.15"
              />
              <motion.circle
                cx="60" cy="60" r="52"
                fill="none" stroke="white" strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 52}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - 0.6) }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                className="text-3xl font-bold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                60%
              </motion.span>
              <span className="text-[10px] text-white/70 uppercase tracking-wider font-medium">
                {t("Selesai", "Complete")}
              </span>
            </div>
          </div>

          <div className="hidden md:flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-300" />
              <span className="text-white/90">{t("+8% minggu ini", "+8% this week")}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <ArrowUpRight className="w-4 h-4 text-green-300" />
              <span className="text-white/90">{t("Sesuai jadwal", "On schedule")}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
