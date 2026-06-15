import React from "react";
import { FolderHeart } from "lucide-react";
import { Button } from "./ui/button";

interface EmptyStateProps {
  onAdd: () => void;
  searchQuery?: string;
}

export default function EmptyState({ onAdd, searchQuery }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-[var(--border)] rounded-xl bg-[var(--surface)]/50 backdrop-blur-sm">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] mb-4">
        <FolderHeart className="h-7 w-7" />
      </div>
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        {searchQuery ? "No bookmarks found" : "No bookmarks yet"}
      </h3>
      <p className="text-sm text-[var(--text-muted)] mt-1.5 max-w-sm leading-relaxed mb-6">
        {searchQuery
          ? "We couldn't find any bookmarks matching your search criteria."
          : "Start organizing your web links by creating your first bookmark. Save, tag, and organize effortlessly."}
      </p>
      
      {!searchQuery && (
        <Button onClick={onAdd} className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-medium py-2 px-6 shadow-lg shadow-[var(--primary)]/20 transition-all hover:scale-105">
          Add your first one →
        </Button>
      )}
    </div>
  );
}
