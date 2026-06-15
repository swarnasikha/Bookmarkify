import React from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/actions/auth";
import { getBookmarks } from "@/lib/actions/bookmarks";
import DashboardContent from "@/components/DashboardContent";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getSessionUser();

  // Secure server-side check (in addition to middleware)
  if (!user) {
    redirect("/login");
  }

  const bookmarks = await getBookmarks();

  return (
    <div className="flex-1 bg-[var(--background)] py-8 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-5xl space-y-8">
        <DashboardContent initialBookmarks={bookmarks} />
      </div>
    </div>
  );
}
