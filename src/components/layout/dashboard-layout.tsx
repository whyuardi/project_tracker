"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "@/components/sidebar/sidebar";
import { Header } from "@/components/header/header";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { LanguageProvider } from "@/hooks/use-language";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <LanguageProvider>
      <TooltipProvider delayDuration={0}>
      <div className="min-h-screen bg-background">
        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <Sidebar
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        </div>

        {/* Mobile sidebar */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
                onClick={() => setMobileMenuOpen(false)}
              />
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="fixed left-0 top-0 z-50 lg:hidden"
              >
                <Sidebar
                  collapsed={false}
                  onToggle={() => setMobileMenuOpen(false)}
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-muted flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <div
          className={cn(
            "min-h-screen flex flex-col transition-[margin-left] duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
            sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-[280px]"
          )}
        >
          <Header
            sidebarCollapsed={sidebarCollapsed}
            onMenuClick={() => setMobileMenuOpen(true)}
          />
          <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>

          {/* Footer */}
          <footer className="border-t border-border px-6 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
              <p>BuildTrack Pro v2.4.0</p>
              <div className="flex items-center gap-4">
                <a href="#" className="hover:text-foreground transition-colors">Support</a>
                <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
                <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </TooltipProvider>
    </LanguageProvider>
  );
}
