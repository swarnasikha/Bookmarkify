"use client";

import React, { useTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Profile } from "@/lib/types";
import { logout } from "@/lib/actions/auth";
import { Bookmark, LayoutDashboard, Globe, LogOut, Menu, Library } from "lucide-react";
import Avatar from "./Avatar";
import { Button } from "./ui/button";
import { useToast } from "./ui/toast";
import { cn } from "@/lib/utils";

interface SidebarProps {
  user: Profile | null;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function Sidebar({ user, isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleLogout = () => {
    startTransition(async () => {
      try {
        await logout();
        toast({
          title: "Logged out successfully",
          description: "See you next time!",
          type: "success",
        });
      } catch {
        toast({
          title: "Logout failed",
          description: "An unexpected error occurred.",
          type: "error",
        });
      }
    });
  };

  const navLinks = [
    { name: "My Bookmarks", href: "/dashboard", icon: LayoutDashboard },
    { name: "Public Profile ↗", href: `/@${user?.handle}`, icon: Globe },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      {/* Sidebar Content */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-screen w-64 flex-col justify-between border-r border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 ease-in-out md:flex md:translate-x-0",
          isOpen ? "translate-x-0 flex" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Logo Section */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-[var(--border)]">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]">
              <Library className="h-4.5 w-4.5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              Bookmarkify
            </span>
            <Button 
              variant="ghost" 
              size="icon" 
              className="ml-auto md:hidden text-[var(--text-muted)] hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>

          {/* User Profile Section */}
          {user && (
            <div className="flex items-center gap-3 px-6 py-6">
              <Avatar handle={user.handle} className="h-10 w-10 text-sm" />
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  @{user.handle}
                </span>
                <span className="text-xs text-[var(--text-muted)] truncate">
                  {user.email}
                </span>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="flex-1 px-4 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 group",
                    isActive
                      ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <Icon className={cn("h-4.5 w-4.5", isActive ? "text-[var(--primary)]" : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]")} />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[var(--border)]">
          <Button
            variant="ghost"
            onClick={handleLogout}
            isLoading={isPending}
            className="w-full flex items-center justify-start gap-3 px-3 py-2 text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Log out</span>
          </Button>
        </div>
      </aside>
    </>
  );
}
