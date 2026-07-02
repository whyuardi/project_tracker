"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Calendar,
  ChevronDown,
  Menu,
  Command,
  X,
  Check,
  Clock,
  AlertTriangle,
  MessageSquare,
  Package,
  ClipboardCheck,
} from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface HeaderProps {
  sidebarCollapsed: boolean;
  onMenuClick: () => void;
}

const notificationIcons: Record<string, React.ElementType> = {
  inspection: ClipboardCheck,
  absence: AlertTriangle,
  message: MessageSquare,
  delay: Clock,
  material: Package,
  completion: Check,
};

export function Header({ sidebarCollapsed, onMenuClick }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const { language, setLanguage, t } = useLanguage();

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const today = new Date().toLocaleDateString(language === "en" ? "en-US" : "id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header
      className={cn(
        "sticky top-0 z-30 h-16 bg-card/80 backdrop-blur-xl border-b border-border",
        "flex items-center justify-between px-6 gap-4",
        "transition-all duration-300"
      )}
    >
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden md:flex flex-col">
          <h2 className="text-sm font-semibold text-foreground leading-none">
            Greenfield Residences
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Phase 2 — Building A
          </p>
        </div>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-xl mx-auto">
        <button
          onClick={() => setSearchOpen(true)}
          className={cn(
            "w-full flex items-center gap-3 h-10 px-4 rounded-xl",
            "bg-muted/50 border border-border/50",
            "text-sm text-muted-foreground",
            "hover:bg-muted hover:border-border transition-all duration-200",
            "group cursor-pointer"
          )}
        >
          <Search className="w-4 h-4 flex-shrink-0" />
          <span className="flex-1 text-left truncate">
            {t("Cari ruangan, pekerja, klien...", "Search rooms, workers, clients...")}
          </span>
          <kbd className="hidden sm:inline-flex items-center gap-1 rounded-md bg-background/80 border border-border px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
            <Command className="w-2.5 h-2.5" />K
          </kbd>
        </button>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* Date */}
        <div className="hidden xl:flex items-center gap-2 text-xs text-muted-foreground px-3 py-1.5 rounded-lg bg-muted/50">
          <Calendar className="w-3.5 h-3.5" />
          <span>{today}</span>
        </div>

        {/* Language Switcher */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl hover:bg-muted text-xs font-bold text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
            <span className="text-sm">{language === 'en' ? '🇬🇧' : '🇮🇩'}</span>
            <span className="hidden sm:inline">{language === 'en' ? 'EN' : 'ID'}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36 rounded-xl shadow-lg border-border">
            <DropdownMenuItem 
              onClick={() => setLanguage('id')} 
              className={`cursor-pointer text-xs font-bold py-2 flex items-center justify-between ${language === 'id' ? 'text-primary' : ''}`}
            >
              <div className="flex items-center gap-2">
                <span>🇮🇩</span>
                <span>Bahasa (ID)</span>
              </div>
              {language === 'id' && <Check className="w-3.5 h-3.5 text-primary" />}
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => setLanguage('en')} 
              className={`cursor-pointer text-xs font-bold py-2 flex items-center justify-between ${language === 'en' ? 'text-primary' : ''}`}
            >
              <div className="flex items-center gap-2">
                <span>🇬🇧</span>
                <span>English (EN)</span>
              </div>
              {language === 'en' && <Check className="w-3.5 h-3.5 text-primary" />}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-[18px] h-[18px]" />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-[18px] h-[18px]" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Notifications */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="relative w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200">
              <Bell className="w-[18px] h-[18px]" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-[9px] font-bold text-white flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-[380px] p-0 rounded-2xl shadow-xl border-border/50"
            sideOffset={8}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <h3 className="text-sm font-semibold">{t("Notifikasi", "Notifications")}</h3>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                {unreadCount} {t("baru", "new")}
              </Badge>
            </div>
            <ScrollArea className="max-h-[400px]">
              <div className="divide-y divide-border">
                {notifications.map((notif) => {
                  const Icon =
                    notificationIcons[notif.type] || Bell;
                  return (
                    <div
                      key={notif.id}
                      className={cn(
                        "flex gap-3 px-4 py-3 hover:bg-muted/50 transition-colors cursor-pointer",
                        !notif.read && "bg-primary/[0.02]"
                      )}
                    >
                      <div
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5",
                          notif.priority === "urgent"
                            ? "bg-destructive/10 text-destructive"
                            : notif.priority === "high"
                            ? "bg-warning/10 text-warning"
                            : "bg-primary/10 text-primary"
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium truncate">
                            {notif.title}
                          </p>
                          {!notif.read && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {notif.description}
                        </p>
                        <p className="text-[10px] text-muted-foreground/70 mt-1">
                          {new Date(notif.timestamp).toLocaleString(language === "en" ? "en-US" : "id-ID", {
                            month: "short",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
            <div className="border-t border-border p-2">
              <Button
                variant="ghost"
                className="w-full text-xs text-muted-foreground hover:text-primary"
              >
                {t("Lihat semua notifikasi", "View all notifications")}
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        {/* User avatar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-muted transition-colors">
              <Avatar className="w-8 h-8 border-2 border-primary/20">
                <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                  JD
                </AvatarFallback>
              </Avatar>
              <ChevronDown className="w-3 h-3 text-muted-foreground hidden sm:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl">
            <div className="px-3 py-2">
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-muted-foreground">
                john.doe@buildtrack.com
              </p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem>{t("Profil", "Profile")}</DropdownMenuItem>
            <DropdownMenuItem>{t("Pengaturan Akun", "Account Settings")}</DropdownMenuItem>
            <DropdownMenuItem>{t("Bantuan & Dukungan", "Help & Support")}</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              {t("Keluar", "Log out")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-start justify-center pt-[20vh]"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xl bg-card rounded-2xl shadow-2xl border border-border overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={t("Cari ruangan, pekerja, klien...", "Search rooms, workers, clients...")}
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-xs text-muted-foreground px-1.5 py-0.5 rounded border border-border"
                >
                  ESC
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground mb-3 font-medium uppercase tracking-wider">
                  {t("Aksi Cepat", "Quick Actions")}
                </p>
                <div className="space-y-1">
                  {[
                    t("Buka Progres Ruangan", "Go to Room Progress"),
                    t("Lihat Status Pekerja", "View Worker Status"),
                    t("Buka Laporan", "Open Reports"),
                    t("Dokumentasi Foto", "Photo Documentation")
                  ].map(
                    (action) => (
                      <button
                        key={action}
                        className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                      >
                        {action}
                      </button>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
