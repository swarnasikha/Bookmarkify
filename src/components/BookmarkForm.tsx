"use client";

import React, { useState, useTransition, useEffect } from "react";
import { Bookmark } from "@/lib/types";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { createBookmark, updateBookmark } from "@/lib/actions/bookmarks";
import { useToast } from "./ui/toast";
import { X, Globe, Shield, Heading, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookmarkFormProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkToEdit?: Bookmark | null;
}

export default function BookmarkForm({ isOpen, onClose, bookmarkToEdit }: BookmarkFormProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const isEditing = !!bookmarkToEdit;

  // Reset form when opened
  useEffect(() => {
    if (isOpen) {
      if (bookmarkToEdit) {
        setTitle(bookmarkToEdit.title);
        setUrl(bookmarkToEdit.url);
        setIsPublic(bookmarkToEdit.is_public);
      } else {
        setTitle("");
        setUrl("");
        setIsPublic(false);
      }
    }
  }, [isOpen, bookmarkToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !url.trim()) {
      toast({
        title: "Validation error",
        description: "Please fill out both the title and the URL.",
        type: "error",
      });
      return;
    }

    startTransition(async () => {
      let result;
      if (isEditing && bookmarkToEdit) {
        result = await updateBookmark(bookmarkToEdit.id, title, url, isPublic);
      } else {
        result = await createBookmark(title, url, isPublic);
      }

      if (result.success) {
        toast({
          title: isEditing ? "Bookmark updated" : "Bookmark added",
          description: `"${title}" has been successfully saved.`,
          type: "success",
        });
        onClose();
      } else {
        toast({
          title: isEditing ? "Failed to update" : "Failed to add bookmark",
          description: result.error || "Something went wrong.",
          type: "error",
        });
      }
    });
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity" 
          onClick={onClose} 
        />
      )}

      {/* Slide-over panel */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[var(--surface)] shadow-2xl border-l border-[var(--border)] transition-transform duration-300 ease-in-out sm:pl-6 sm:pr-6 sm:py-6 p-4 flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 mb-6">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {isEditing ? "Edit Bookmark" : "Add Bookmark"}
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Title Field */}
            <div className="space-y-2">
              <label htmlFor="title" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                <Heading className="h-3.5 w-3.5" />
                Bookmark Title
              </label>
              <Input
                id="title"
                type="text"
                placeholder="e.g. Bookmarkify"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isPending}
                className="bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-primary)] focus-visible:ring-[var(--primary)] placeholder:text-[var(--text-muted)]"
                required
              />
            </div>

            {/* URL Field */}
            <div className="space-y-2">
              <label htmlFor="url" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                <Link2 className="h-3.5 w-3.5" />
                URL / Link
              </label>
              <Input
                id="url"
                type="text"
                placeholder="e.g. bookmarkify.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={isPending}
                className="bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-primary)] focus-visible:ring-[var(--primary)] placeholder:text-[var(--text-muted)]"
                required
              />
            </div>

            {/* Public/Private Toggle Switch */}
            <div className="pt-4 border-t border-[var(--border)]">
              <label className="flex items-center justify-between cursor-pointer group">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                    {isPublic ? <Globe className="h-4 w-4 text-[var(--success)]" /> : <Shield className="h-4 w-4 text-[var(--primary)]" />}
                    {isPublic ? "Public Directory" : "Private Dashboard"}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] mt-1">
                    {isPublic
                      ? "Anyone can view this on your public page"
                      : "Only visible to you on this dashboard"}
                  </span>
                </div>
                <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-within:ring-2 focus-within:ring-[var(--primary)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--background)]"
                     style={{ backgroundColor: isPublic ? "var(--primary)" : "var(--surface-hover)", border: "1px solid var(--border)" }}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    disabled={isPending}
                  />
                  <span
                    className={cn(
                      "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                      isPublic ? "translate-x-6" : "translate-x-1"
                    )}
                  />
                </div>
              </label>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[var(--border)] flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isPending}
              className="flex-1 border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isPending}
              className="flex-1 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-md shadow-[var(--primary)]/20"
            >
              {isEditing ? "Save Changes" : "Save Bookmark"}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
