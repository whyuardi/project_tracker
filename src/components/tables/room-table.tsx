"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreHorizontal,
  ArrowUpDown,
  X,
  Camera,
  TrendingUp,
  User,
  Calendar,
  DollarSign,
  Package,
  Clock,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { rooms } from "@/lib/mock-data";
import { Room, RoomStatus, ConstructionPhase } from "@/types";
import { cn } from "@/lib/utils";

const statusConfig: Record<RoomStatus, { label: string; color: string; bg: string }> = {
  completed: { label: "Completed", color: "text-emerald-700 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
  "in-progress": { label: "In Progress", color: "text-amber-700 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/10" },
  pending: { label: "Pending", color: "text-slate-600 dark:text-slate-400", bg: "bg-slate-100 dark:bg-slate-500/10" },
  delayed: { label: "Delayed", color: "text-red-700 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
};

const phaseLabels: Record<ConstructionPhase, string> = {
  planning: "Planning",
  cleaning: "Cleaning",
  construction: "Construction",
  electrical: "Electrical",
  mechanical: "Mechanical",
  interior: "Interior",
  painting: "Painting",
  finishing: "Finishing",
  inspection: "Inspection",
  completed: "Completed",
};

type SortKey = "roomNumber" | "floor" | "progress" | "status" | "lastUpdate";
type SortDir = "asc" | "desc";

export function RoomTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [floorFilter, setFloorFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("roomNumber");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const pageSize = 10;

  const filtered = useMemo(() => {
    let result = [...rooms];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.roomNumber.includes(q) ||
          r.client.name.toLowerCase().includes(q) ||
          r.assignedWorkers.some((w) => w.name.toLowerCase().includes(q))
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((r) => r.status === statusFilter);
    }

    if (floorFilter !== "all") {
      result = result.filter((r) => r.floor === parseInt(floorFilter));
    }

    result.sort((a, b) => {
      let comparison = 0;
      switch (sortKey) {
        case "roomNumber":
          comparison = parseInt(a.roomNumber) - parseInt(b.roomNumber);
          break;
        case "floor":
          comparison = a.floor - b.floor;
          break;
        case "progress":
          comparison = a.progress - b.progress;
          break;
        case "status":
          comparison = a.status.localeCompare(b.status);
          break;
        case "lastUpdate":
          comparison = a.lastUpdate.localeCompare(b.lastUpdate);
          break;
      }
      return sortDir === "asc" ? comparison : -comparison;
    });

    return result;
  }, [search, statusFilter, floorFilter, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return <ArrowUpDown className="w-3 h-3 ml-1 opacity-40" />;
    return sortDir === "asc" ? (
      <ChevronUp className="w-3 h-3 ml-1" />
    ) : (
      <ChevronDown className="w-3 h-3 ml-1" />
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search rooms, clients, workers..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="pl-9 h-10 rounded-xl"
            />
          </div>
          <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
            <SelectTrigger className="w-full sm:w-[160px] h-10 rounded-xl">
              <Filter className="w-3.5 h-3.5 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="delayed">Delayed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={floorFilter} onValueChange={(v) => { setFloorFilter(v); setPage(1); }}>
            <SelectTrigger className="w-full sm:w-[140px] h-10 rounded-xl">
              <SelectValue placeholder="Floor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Floors</SelectItem>
              {[1, 2, 3, 4, 5].map((f) => (
                <SelectItem key={f} value={String(f)}>Floor {f}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Showing <span className="font-medium text-foreground">{paginated.length}</span> of{" "}
            <span className="font-medium text-foreground">{filtered.length}</span> rooms
          </p>
          {(search || statusFilter !== "all" || floorFilter !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs"
              onClick={() => { setSearch(""); setStatusFilter("all"); setFloorFilter("all"); setPage(1); }}
            >
              <X className="w-3 h-3 mr-1" /> Clear filters
            </Button>
          )}
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border overflow-hidden bg-card">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("roomNumber")}>
                  <div className="flex items-center text-xs">Room <SortIcon column="roomNumber" /></div>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("floor")}>
                  <div className="flex items-center text-xs">Floor <SortIcon column="floor" /></div>
                </TableHead>
                <TableHead className="text-xs">Client</TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("progress")}>
                  <div className="flex items-center text-xs">Progress <SortIcon column="progress" /></div>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("status")}>
                  <div className="flex items-center text-xs">Status <SortIcon column="status" /></div>
                </TableHead>
                <TableHead className="text-xs hidden lg:table-cell">Worker</TableHead>
                <TableHead className="cursor-pointer select-none hidden md:table-cell" onClick={() => toggleSort("lastUpdate")}>
                  <div className="flex items-center text-xs">Updated <SortIcon column="lastUpdate" /></div>
                </TableHead>
                <TableHead className="text-xs text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((room) => {
                const config = statusConfig[room.status];
                return (
                  <TableRow
                    key={room.id}
                    className="group cursor-pointer"
                    onClick={() => setSelectedRoom(room)}
                  >
                    <TableCell className="font-medium text-sm">{room.roomNumber}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">F{room.floor}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-[8px] bg-muted">{room.client.avatar}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm truncate max-w-[120px]">{room.client.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 w-[120px]">
                        <Progress value={room.progress} className="h-1.5 flex-1" />
                        <span className="text-xs text-muted-foreground font-medium w-8 text-right">{room.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={cn("text-[10px] border-0 font-medium", config.color, config.bg)}>
                        {config.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex -space-x-1.5">
                        {room.assignedWorkers.slice(0, 2).map((w) => (
                          <Avatar key={w.id} className="w-6 h-6 border-2 border-card">
                            <AvatarFallback className="text-[7px] bg-muted">{w.avatar}</AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground hidden md:table-cell">{room.lastUpdate}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => { e.stopPropagation(); setSelectedRoom(room); }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Page {page} of {totalPages}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              className="h-8 w-8 p-0 rounded-lg"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                variant={p === page ? "default" : "outline"}
                size="sm"
                className="h-8 w-8 p-0 rounded-lg text-xs"
                onClick={() => setPage(p)}
              >
                {p}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="h-8 w-8 p-0 rounded-lg"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Room Detail Panel */}
      <Sheet open={!!selectedRoom} onOpenChange={() => setSelectedRoom(null)}>
        <SheetContent className="w-full sm:max-w-lg p-0 overflow-hidden">
          {selectedRoom && <RoomDetailPanel room={selectedRoom} onClose={() => setSelectedRoom(null)} />}
        </SheetContent>
      </Sheet>
    </>
  );
}

function RoomDetailPanel({ room, onClose }: { room: Room; onClose: () => void }) {
  const config = statusConfig[room.status];

  return (
    <ScrollArea className="h-full">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold">Room {room.roomNumber}</h2>
            <Badge variant="secondary" className={cn("text-xs border-0", config.color, config.bg)}>
              {config.label}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{room.description}</p>
        </div>

        <Separator />

        {/* Client */}
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">{room.client.avatar}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{room.client.name}</p>
            <p className="text-xs text-muted-foreground">{room.client.company}</p>
          </div>
        </div>

        {/* Progress */}
        <Card className="py-0 gap-0 border-border/50">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current Progress</span>
              <span className="text-lg font-bold text-primary">{room.progress}%</span>
            </div>
            <Progress value={room.progress} className="h-2.5" />
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>Phase: {phaseLabels[room.currentPhase]}</span>
            </div>
          </CardContent>
        </Card>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-muted/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <Calendar className="w-3.5 h-3.5" /> Est. Finish
            </div>
            <p className="text-sm font-medium">{room.estimatedFinish}</p>
          </div>
          <div className="rounded-xl bg-muted/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <DollarSign className="w-3.5 h-3.5" /> Budget Used
            </div>
            <p className="text-sm font-medium">${(room.budgetUsed / 1000).toFixed(1)}k / ${(room.budgetTotal / 1000).toFixed(1)}k</p>
          </div>
          <div className="rounded-xl bg-muted/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <Package className="w-3.5 h-3.5" /> Material Used
            </div>
            <p className="text-sm font-medium">{room.materialUsed}%</p>
          </div>
          <div className="rounded-xl bg-muted/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <User className="w-3.5 h-3.5" /> Workers
            </div>
            <p className="text-sm font-medium">{room.assignedWorkers.length}</p>
          </div>
        </div>

        {/* Assigned Workers */}
        <div>
          <h3 className="text-sm font-semibold mb-3">Assigned Workers</h3>
          <div className="space-y-2">
            {room.assignedWorkers.map((worker) => (
              <div key={worker.id} className="flex items-center gap-3 rounded-xl p-2.5 bg-muted/30">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">{worker.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{worker.name}</p>
                  <p className="text-xs text-muted-foreground">{worker.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="text-sm font-semibold mb-3">Progress Timeline</h3>
          <div className="space-y-0">
            {room.timeline.map((event, index) => (
              <div key={event.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-3 h-3 rounded-full border-2 flex-shrink-0",
                      event.status === "completed"
                        ? "bg-primary border-primary"
                        : event.status === "active"
                        ? "bg-amber-500 border-amber-500"
                        : "bg-background border-border"
                    )}
                  />
                  {index < room.timeline.length - 1 && (
                    <div className={cn("w-px flex-1 min-h-[24px]", event.status === "completed" ? "bg-primary/30" : "bg-border")} />
                  )}
                </div>
                <div className="pb-4 -mt-0.5">
                  <p className={cn("text-xs font-medium", event.status === "pending" ? "text-muted-foreground" : "text-foreground")}>
                    {phaseLabels[event.phase]}
                  </p>
                  {event.date && <p className="text-[10px] text-muted-foreground mt-0.5">{event.date}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button className="flex-1 rounded-xl" size="sm">
            <Camera className="w-4 h-4 mr-2" /> View Photos
          </Button>
          <Button className="flex-1 rounded-xl" variant="outline" size="sm">
            <TrendingUp className="w-4 h-4 mr-2" /> Update Progress
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
}
