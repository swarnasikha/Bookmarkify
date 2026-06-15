"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { signUp } from "@/lib/actions/auth";
import { useToast } from "@/components/ui/toast";
import { UserPlus, Mail, Lock, AtSign } from "lucide-react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [handle, setHandle] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const cleanHandle = handle.replace(/^@/, "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password || !handle) {
      toast({
        title: "All fields required",
        description: "Please fill out email, password, and username handle.",
        type: "error",
      });
      return;
    }

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    formData.append("handle", cleanHandle);

    startTransition(async () => {
      const result = await signUp(null, formData);
      if (result.error) {
        toast({
          title: "Sign up failed",
          description: result.error,
          type: "error",
        });
      } else {
        toast({
          title: "Account created!",
          description: "Welcome to Bookmarkify.",
          type: "success",
        });
      }
    });
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[var(--background)] min-h-screen">
      <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
        <Card className="border-[var(--border)] shadow-[0_0_40px_rgba(124,58,237,0.1)] bg-[var(--surface)]">
          <CardHeader className="space-y-1 text-center pb-6">
            <div className="flex justify-center mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] shadow-sm">
                <UserPlus className="h-6 w-6" />
              </div>
            </div>
            <CardTitle className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Create an account
            </CardTitle>
            <CardDescription className="text-sm text-[var(--text-muted)]">
              Enter your details below to build your personal bookmark directory
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Address */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isPending}
                  required
                  className="bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-primary)] focus-visible:ring-[var(--primary)] focus-visible:ring-offset-[var(--surface)] placeholder:text-[var(--text-muted)]"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isPending}
                  required
                  className="bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-primary)] focus-visible:ring-[var(--primary)] focus-visible:ring-offset-[var(--surface)] placeholder:text-[var(--text-muted)]"
                />
              </div>

              {/* Handle */}
              <div className="space-y-2">
                <label htmlFor="handle" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                  <AtSign className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  Username Handle
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] text-sm font-medium">@</span>
                  <Input
                    id="handle"
                    type="text"
                    placeholder="username"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    disabled={isPending}
                    className="pl-7 bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-primary)] focus-visible:ring-[var(--primary)] focus-visible:ring-offset-[var(--surface)] placeholder:text-[var(--text-muted)]"
                    required
                  />
                </div>
                
                {/* Live Preview */}
                <p className="text-xs text-[var(--primary)] bg-[var(--primary)]/10 border border-[var(--primary)]/20 rounded-lg p-2 font-medium transition-all duration-300 mt-2">
                  Your profile will be at: <span className="font-mono">/@{cleanHandle || "username"}</span>
                </p>
              </div>

              <Button
                type="submit"
                isLoading={isPending}
                className="w-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-medium shadow-md shadow-[var(--primary)]/20 py-6 mt-4 transition-all hover:scale-[1.02]"
              >
                Sign Up
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-2 text-center text-sm text-[var(--text-muted)] border-t border-[var(--border)] pt-6 mt-2">
            <div>
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)] hover:underline">
                Log In
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
