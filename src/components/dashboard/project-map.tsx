"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { rooms } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusColors = {
  completed: "bg-emerald-500 hover:bg-emerald-400",
  "in-progress": "bg-amber-500 hover:bg-amber-400",
  pending: "bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500",
  delayed: "bg-red-500 hover:bg-red-400",
};

const statusLabels = {
  completed: "Completed",
  "in-progress": "In Progress",
  pending: "Pending",
  delayed: "Delayed",
};

export function ProjectMap() {
  const floors = [1, 2, 3, 4, 5];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
    >
      <Card className="border-border/50 py-0 gap-0">
        <CardHeader className="pt-5 px-5 pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">
              Project Map
            </CardTitle>
            <div className="flex items-center gap-3">
              {Object.entries(statusLabels).map(([key, label]) => (
                <div key={key} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <span className={cn("w-2 h-2 rounded-sm", statusColors[key as keyof typeof statusColors])} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <div className="space-y-3">
            {floors.map((floor) => {
              const floorRooms = rooms.filter((r) => r.floor === floor);
              return (
                <div key={floor} className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground font-medium w-8 flex-shrink-0">
                    F{floor}
                  </span>
                  <div className="flex-1 flex gap-1.5 flex-wrap">
                    {floorRooms.map((room) => (
                      <Tooltip key={room.id} delayDuration={0}>
                        <TooltipTrigger asChild>
                          <motion.button
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.95 }}
                            className={cn(
                              "w-8 h-8 rounded-lg text-[9px] font-bold text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm",
                              statusColors[room.status]
                            )}
                          >
                            {room.roomNumber.slice(-2)}
                          </motion.button>
                        </TooltipTrigger>
                        <TooltipContent className="text-xs">
                          <p className="font-medium">Room {room.roomNumber}</p>
                          <p className="text-muted-foreground">
                            {statusLabels[room.status]} • {room.progress}%
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
