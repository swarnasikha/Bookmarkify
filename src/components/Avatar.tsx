import React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps {
  handle: string;
  className?: string;
}

export default function Avatar({ handle, className }: AvatarProps) {
  const initials = handle.slice(0, 2).toUpperCase();

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-bold tracking-wider shrink-0",
        className
      )}
    >
      {initials}
    </div>
  );
}
