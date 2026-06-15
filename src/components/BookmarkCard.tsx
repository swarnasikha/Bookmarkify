"use client";

import React, { useState, useTransition } from "react";
import { Bookmark } from "@/lib/types";
import { updateBookmark, deleteBookmark } from "@/lib/actions/bookmarks";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useToast } from "./ui/toast";
import { Edit2, Trash2, Globe, Shield, ExternalLink, Link2, Calendar, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookmarkCardProps {
  bookmark: Bookmark;
  onEdit: (bookmark: Bookmark) => void;
}

export default function BookmarkCard({ bookmark, onEdit }: BookmarkCardProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isPendingDelete, startDeleteTransition] = useTransition();
  const { toast } = useToast();

  const handleDeleteSubmit = () => {
    startDeleteTransition(async () => {
      const result = await deleteBookmark(bookmark.id);
      if (result.success) {
        toast({
          title: "Bookmark deleted",
          description: `"${bookmark.title}" was removed.`,
          type: "success",
        });
      } else {
        toast({
          title: "Failed to delete bookmark",
          description: result.error || "An unexpected error occurred.",
          type: "error",
        });
        setShowDeleteConfirm(false);
      }
    });
  };

  const formattedDate = new Date(bookmark.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="group relative border border-[var(--border)] rounded-xl bg-[var(--surface)] p-5 hover:border-[var(--primary)]/50 transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-[var(--primary)]/5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Title & External Link */}
          <div className="flex items-center gap-2 mb-1.5">
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-semibold text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors inline-flex items-center gap-1.5 focus-visible:underline focus:outline-none group/title truncate"
            >
              <span className="truncate">{bookmark.title}</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-0 group-hover/title:opacity-100 transition-opacity text-[var(--primary)] shrink-0" />
            </a>
          </div>

          {/* Muted URL text */}
          <p className="text-xs text-[var(--text-muted)] font-mono truncate mb-4 flex items-center gap-1.5">
            <Link2 className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
            <span className="truncate">{bookmark.url}</span>
          </p>

          {/* Bottom Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {bookmark.is_public ? (
                <div className="flex items-center gap-1.5 rounded-full bg-[var(--success)]/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--success)] border border-[var(--success)]/20">
                  <Globe className="h-3 w-3" />
                  <span>Public</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 rounded-full bg-[var(--surface-hover)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-muted)] border border-[var(--border)]">
                  <Shield className="h-3 w-3" />
                  <span>Private</span>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-1 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(bookmark)}
                className="h-8 w-8 text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-[var(--surface-hover)] rounded-lg"
              >
                <Edit2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowDeleteConfirm(true)}
                className="h-8 w-8 text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10 rounded-lg"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[var(--surface)]/95 backdrop-blur-sm rounded-xl border border-[var(--danger)]/30 animate-in fade-in duration-200">
          <div className="text-center px-4">
            <p className="text-sm font-semibold text-[var(--text-primary)] mb-3">Delete this bookmark?</p>
            <div className="flex items-center justify-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                disabled={isPendingDelete}
                onClick={() => setShowDeleteConfirm(false)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                isLoading={isPendingDelete}
                onClick={handleDeleteSubmit}
                className="bg-[var(--danger)] hover:bg-red-600 text-white shadow-lg shadow-[var(--danger)]/20"
              >
                Yes, delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
