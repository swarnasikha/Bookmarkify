import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Globe, Shield, Bookmark, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[var(--background)] text-[var(--text-primary)] min-h-[calc(100vh-4rem)]">
      
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <main className="container relative z-10 mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8 text-center flex flex-col items-center flex-1 justify-center">
        
        {/* Hero Title */}
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl max-w-3xl leading-[1.1] mb-6">
          Your bookmarks.<br />Beautifully organized.
        </h1>

        {/* Hero Subtitle */}
        <p className="text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed mb-10">
          Save, organize, and share your favorite links with a personal public profile. 
          A clean, modern space for the web&apos;s best resources.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-24 w-full max-w-xs sm:max-w-none">
          <Link href="/signup" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-medium py-6 px-8 shadow-lg shadow-[var(--primary)]/20 flex items-center justify-center gap-2 group transition-all hover:scale-105">
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/@demo" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] font-medium py-6 px-8 transition-all">
              See an example
            </Button>
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <div className="flex flex-col p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-sm hover:border-[var(--primary)]/50 transition-colors">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] mb-4">
              <Bookmark className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">Save anything</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Quickly stash articles, tools, and inspiration. Everything is beautifully formatted and easy to find.
            </p>
          </div>

          <div className="flex flex-col p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-sm hover:border-[var(--primary)]/50 transition-colors">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] mb-4">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">Private by default</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Your bookmarks are yours. Keep sensitive links and personal reading lists securely locked away.
            </p>
          </div>

          <div className="flex flex-col p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-sm hover:border-[var(--primary)]/50 transition-colors">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] mb-4">
              <Globe className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">Share your profile</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Curate a public directory of resources. Share your unique @handle with the world instantly.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
