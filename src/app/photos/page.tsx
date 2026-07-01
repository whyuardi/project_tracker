"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Camera, Image, Grid3X3, ZoomIn, X, Calendar, User } from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { photos } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const gradients = [
  "from-emerald-400 to-cyan-400",
  "from-violet-400 to-purple-500",
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-500",
  "from-blue-400 to-indigo-500",
  "from-teal-400 to-emerald-500",
  "from-fuchsia-400 to-pink-500",
  "from-sky-400 to-blue-500",
  "from-lime-400 to-green-500",
  "from-orange-400 to-red-400",
  "from-cyan-400 to-teal-500",
  "from-indigo-400 to-violet-500",
];

function PhotoCard({ photo, index, onClick }: { photo: typeof photos[0]; index: number; onClick: () => void }) {
  const gradient = gradients[index % gradients.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3]"
      onClick={onClick}
    >
      {/* Gradient placeholder for photo */}
      <div className={cn("absolute inset-0 bg-gradient-to-br", gradient)} />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />

      {/* Camera icon overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <Camera className="w-12 h-12 text-white" />
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <div className="glass rounded-xl p-3 space-y-1">
          <p className="text-sm font-medium text-white">{photo.caption}</p>
          <div className="flex items-center gap-3 text-xs text-white/80">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {photo.uploadedBy}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {photo.uploadedAt}
            </span>
          </div>
        </div>
      </div>

      {/* Zoom icon */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-8 h-8 rounded-lg bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <ZoomIn className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Category badge */}
      <div className="absolute top-3 left-3">
        <Badge className="text-[10px] bg-black/40 text-white border-0 backdrop-blur-sm capitalize">
          {photo.category}
        </Badge>
      </div>
    </motion.div>
  );
}

export default function PhotosPage() {
  const [tab, setTab] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = tab === "all" ? photos : photos.filter((p) => p.category === tab);

  return (
    <DashboardLayout>
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Photo Documentation</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Visual record of construction progress across all rooms.
            </p>
          </div>
          <Button className="rounded-xl">
            <Upload className="w-4 h-4 mr-2" /> Upload Photos
          </Button>
        </div>

        {/* Upload Area */}
        <Card className="border-dashed border-2 border-border hover:border-primary/50 transition-colors cursor-pointer py-0 gap-0">
          <CardContent className="flex flex-col items-center justify-center py-10 text-center">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <Image className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-sm font-medium mb-1">Drop photos here or click to upload</h3>
            <p className="text-xs text-muted-foreground">Supports JPG, PNG, HEIC up to 25MB each</p>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="rounded-xl">
            <TabsTrigger value="all" className="rounded-lg text-xs">All Photos ({photos.length})</TabsTrigger>
            <TabsTrigger value="before" className="rounded-lg text-xs">Before ({photos.filter(p => p.category === "before").length})</TabsTrigger>
            <TabsTrigger value="progress" className="rounded-lg text-xs">Progress ({photos.filter(p => p.category === "progress").length})</TabsTrigger>
            <TabsTrigger value="after" className="rounded-lg text-xs">After ({photos.filter(p => p.category === "after").length})</TabsTrigger>
          </TabsList>

          <TabsContent value={tab} className="mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((photo, i) => (
                <PhotoCard key={photo.id} photo={photo} index={i} onClick={() => setLightbox(i)} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Lightbox */}
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-full max-w-3xl aspect-video rounded-2xl overflow-hidden">
              <div className={cn("w-full h-full bg-gradient-to-br flex items-center justify-center", gradients[lightbox % gradients.length])}>
                <div className="text-center text-white">
                  <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">{filtered[lightbox]?.caption}</p>
                  <p className="text-sm text-white/70 mt-1">Room {filtered[lightbox]?.room} • {filtered[lightbox]?.uploadedBy}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
