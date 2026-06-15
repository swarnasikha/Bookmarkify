"use client";

import React, { useState, useMemo } from "react";
import { Bookmark } from "@/lib/types";
import BookmarkCard from "./BookmarkCard";
import BookmarkForm from "./BookmarkForm";
import EmptyState from "./EmptyState";
import { Search, Globe, Shield, ListFilter, Plus } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface DashboardContentProps {
  initialBookmarks: Bookmark[];
}

export default function DashboardContent({ initialBookmarks }: DashboardContentProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "public" | "private">("all");
  
  // Slide-over form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [bookmarkToEdit, setBookmarkToEdit] = useState<Bookmark | null>(null);

  const filteredBookmarks = useMemo(() => {
    return initialBookmarks.filter((bookmark) => {
      // Search matching
      const matchesSearch =
        bookmark.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bookmark.url.toLowerCase().includes(searchQuery.toLowerCase());

      // Tab matching
      if (activeTab === "public") return matchesSearch && bookmark.is_public;
      if (activeTab === "private") return matchesSearch && !bookmark.is_public;

      return matchesSearch;
    });
  }, [initialBookmarks, searchQuery, activeTab]);

  const handleOpenForm = (bookmark?: Bookmark) => {
    setBookmarkToEdit(bookmark || null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    // Add small delay to avoid flicker of changing text while animating out
    setTimeout(() => setBookmarkToEdit(null), 300);
  };

  return (
    <div className="space-y-6">
      {/* Top Bar: Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            My Bookmarks
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            {initialBookmarks.length} {initialBookmarks.length === 1 ? "bookmark" : "bookmarks"} total
          </p>
        </div>
        <Button onClick={() => handleOpenForm()} className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-md shadow-[var(--primary)]/20 w-full sm:w-auto">
          <Plus className="h-4.5 w-4.5 mr-1.5" />
          Add Bookmark
        </Button>
      </div>

      {/* Filters Section */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        {/* Search Input */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
          <Input
            type="text"
            placeholder="Search bookmarks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-[var(--surface)] border-[var(--border)] text-[var(--text-primary)] focus-visible:ring-[var(--primary)] placeholder:text-[var(--text-muted)] h-10"
          />
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 w-full md:w-auto overflow-x-auto p-1 bg-[var(--surface)] border border-[var(--border)] rounded-lg scrollbar-none shrink-0">
          <button
            onClick={() => setActiveTab("all")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all",
              activeTab === "all"
                ? "bg-[var(--surface-hover)] text-[var(--text-primary)] shadow-sm"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            <ListFilter className="h-3.5 w-3.5" />
            <span>All</span>
          </button>
          
          <button
            onClick={() => setActiveTab("public")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all",
              activeTab === "public"
                ? "bg-[var(--success)]/10 text-[var(--success)] shadow-sm border border-[var(--success)]/20"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Public</span>
          </button>

          <button
            onClick={() => setActiveTab("private")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all",
              activeTab === "private"
                ? "bg-[var(--surface-hover)] text-[var(--text-primary)] shadow-sm border border-[var(--border)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Private</span>
          </button>
        </div>
      </div>

      {/* Bookmarks Grid or Empty State */}
      {filteredBookmarks.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filteredBookmarks.map((bookmark) => (
            <BookmarkCard 
              key={bookmark.id} 
              bookmark={bookmark} 
              onEdit={handleOpenForm}
            />
          ))}
        </div>
      ) : (
        <EmptyState 
          onAdd={() => handleOpenForm()} 
          searchQuery={searchQuery || activeTab !== "all" ? "Filtered" : ""} 
        />
      )}

      {/* Slide-over Form */}
      <BookmarkForm 
        isOpen={isFormOpen} 
        onClose={handleCloseForm} 
        bookmarkToEdit={bookmarkToEdit} 
      />
    </div>
  );
}
