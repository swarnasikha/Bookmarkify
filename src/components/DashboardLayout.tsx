"use client";

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { Profile } from "@/lib/types";
import { Bookmark, Menu, Library } from "lucide-react";
import { Button } from "./ui/button";

interface DashboardLayoutProps {
  user: Profile | null;
  children: React.ReactNode;
}

export default function DashboardLayout({ user, children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--background)]">
      <Sidebar user={user} isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <div className="flex-1 flex flex-col md:ml-64 transition-all duration-300">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] p-4 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
              <Library className="h-4.5 w-4.5" />
            </div>
            <span className="font-bold text-[var(--text-primary)]">Bookmarkify</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
            <Menu className="h-5 w-5" />
          </Button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-5xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
