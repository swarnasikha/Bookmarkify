import React from "react";
import Link from "next/link";
import { getPublicBookmarksForHandle } from "@/lib/actions/bookmarks";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, UserMinus, ArrowLeft, ExternalLink, Link2, Share2, Bookmark } from "lucide-react";
import Avatar from "@/components/Avatar";

export const dynamic = "force-dynamic";

interface PublicProfileProps {
  params: {
    handle: string;
  };
}

export default async function PublicProfilePage({ params }: PublicProfileProps) {
  const decodedHandle = decodeURIComponent(params.handle);
  const cleanHandle = decodedHandle.replace(/^@/, "");

  const { profile, bookmarks } = await getPublicBookmarksForHandle(cleanHandle);

  // If profile/handle does not exist, render clean 404 page
  if (!profile) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 bg-[var(--background)] min-h-screen">
        <div className="w-full max-w-md text-center animate-in fade-in zoom-in-95 duration-500">
          <Card className="border-[var(--border)] shadow-[0_0_40px_rgba(124,58,237,0.1)] bg-[var(--surface)] p-6">
            <CardHeader className="space-y-2 pb-4">
              <div className="flex justify-center mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--danger)]/10 text-[var(--danger)] shadow-sm">
                  <UserMinus className="h-6 w-6" />
                </div>
              </div>
              <CardTitle className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                Directory Not Found
              </CardTitle>
              <CardDescription className="text-[var(--text-muted)]">
                The public directory for <span className="font-semibold font-mono text-[var(--primary)]">@{cleanHandle}</span> does not exist or has not been created yet.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Want to claim this handle? Sign up now to reserve your custom public link hub.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-center pt-2">
                <Link href="/" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full sm:w-auto gap-2 border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-all">
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back Home</span>
                  </Button>
                </Link>
                <Link href="/signup" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-md shadow-[var(--primary)]/20 transition-all">
                    Register Handle
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[var(--background)] min-h-[calc(100vh-4rem)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-3xl space-y-8 py-12 px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-[var(--border)]">
          <div className="flex items-center gap-4">
            <Avatar handle={profile.handle} className="h-16 w-16 text-xl shadow-lg shadow-black/20 border-2 border-[var(--surface-hover)]" />
            <div className="space-y-1">
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] flex items-center gap-2">
                {profile.handle}&apos;s Bookmarks
              </h1>
              <p className="text-sm text-[var(--text-muted)]">
                Curated public links collection shared by @{profile.handle}.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full border border-[var(--success)]/20 bg-[var(--success)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--success)] shadow-sm">
              <Globe className="h-3.5 w-3.5" />
              <span>Public Directory</span>
            </div>
          </div>
        </div>

        {/* Public Bookmarks List */}
        {bookmarks.length > 0 ? (
          <div className="space-y-4">
            {bookmarks.map((bookmark) => (
              <div 
                key={bookmark.id} 
                className="group relative border border-[var(--border)] rounded-xl bg-[var(--surface)] p-5 hover:border-[var(--primary)]/50 transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-[var(--primary)]/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <a
                      href={bookmark.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base sm:text-lg font-semibold text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors inline-flex items-center gap-2 group/title focus-visible:underline focus:outline-none"
                    >
                      <span className="break-all">{bookmark.title}</span>
                      <ExternalLink className="h-4 w-4 opacity-0 group-hover/title:opacity-100 transition-opacity text-[var(--primary)] shrink-0" />
                    </a>
                    
                    <p className="text-xs text-[var(--text-muted)] font-mono mt-2 flex items-center gap-1.5 truncate">
                      <Link2 className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                      <span className="truncate break-all">{bookmark.url}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 text-center bg-[var(--surface)]/50 border border-dashed border-[var(--border)] rounded-xl backdrop-blur-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] mb-4">
              <Share2 className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">No public links yet</h3>
            <p className="text-sm text-[var(--text-muted)] mt-1.5 max-w-sm leading-relaxed">
              @{profile.handle} has not made any bookmarked links public yet. Check back later!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
