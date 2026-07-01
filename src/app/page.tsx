"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { HeroSection } from "@/components/dashboard/hero-section";
import { OverviewCards } from "@/components/cards/overview-cards";
import { ProjectHealth } from "@/components/dashboard/project-health";
import {
  WeeklyProgressChart,
  RoomCompletionChart,
  ConstructionStatusChart,
} from "@/components/charts/charts";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentActivities } from "@/components/dashboard/recent-activities";
import { WorkerStatus } from "@/components/dashboard/worker-status";
import { ProjectMap } from "@/components/dashboard/project-map";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-[1600px] mx-auto">
        {/* Hero */}
        <HeroSection />

        {/* Overview Cards */}
        <OverviewCards />

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - 2/3 */}
          <div className="lg:col-span-2 space-y-6">
            <WeeklyProgressChart />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RoomCompletionChart />
              <ConstructionStatusChart />
            </div>
            <ProjectMap />
          </div>

          {/* Right column - 1/3 */}
          <div className="space-y-6">
            <QuickActions />
            <ProjectHealth />
            <RecentActivities />
            <WorkerStatus />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
