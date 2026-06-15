"use client";

import React, { useTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, LayoutDashboard, Globe, LogOut, Sun, Moon, Library } from "lucide-react";
import { Button } from "./ui/button";
import Avatar from "./Avatar";
import { Profile } from "@/lib/types";
import { logout } from "@/lib/actions/auth";
import { useToast } from "./ui/toast";
import { useTheme } from "./ThemeProvider";

interface NavbarClientProps {
  user: Profile | null;
}

export default function NavbarClient({ user }: NavbarClientProps) {
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const { theme, toggleTheme } = useTheme();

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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[var(--background)]/80 text-[var(--text-primary)] backdrop-blur-md border-b border-[var(--border)] transition-colors duration-300">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2.5 group transition-all">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-white shadow-[0_0_15px_rgba(124,58,237,0.4)] group-hover:scale-105 transition-transform duration-200">
            <Library className="h-4.5 w-4.5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[var(--text-primary)] hidden sm:block">
            Bookmarkify
          </span>
        </Link>

        {/* Navigation Actions */}
        <nav className="flex items-center gap-2 sm:gap-3">
          
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme} 
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </Button>

          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className={`text-sm ${pathname === "/dashboard" ? "text-[var(--primary)] bg-[var(--primary)]/10" : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"}`}>
                  <LayoutDashboard className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Button>
              </Link>
              <Link href={`/@${user.handle}`}>
                <Button variant="ghost" size="sm" className={`text-sm ${pathname === `/@${user.handle}` ? "text-[var(--primary)] bg-[var(--primary)]/10" : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"}`}>
                  <Globe className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Profile</span>
                </Button>
              </Link>
              
              <div className="h-6 w-px bg-[var(--border)] mx-1" />

              <Avatar handle={user.handle} className="h-8 w-8 text-xs hidden sm:flex border border-[var(--border)]" />
              
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleLogout}
                isLoading={isPending}
                className="text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <div className="h-6 w-px bg-[var(--border)] mx-1" />
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]">
                  Log In
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-md shadow-[var(--primary)]/20 hover:scale-105 transition-all">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
