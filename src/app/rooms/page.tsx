"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { RoomTable } from "@/components/tables/room-table";

export default function RoomsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Room Progress</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor and manage the progress of all 50 rooms in the project.
          </p>
        </div>
        <RoomTable />
      </div>
    </DashboardLayout>
  );
}
