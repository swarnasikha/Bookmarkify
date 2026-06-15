"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../supabase/server";
import { Bookmark, Profile } from "../types";
import { getSessionUser } from "./auth";

export async function getBookmarks(): Promise<Bookmark[]> {
  const user = await getSessionUser();
  if (!user) return [];

  const supabase = createClient();
  const { data, error } = await supabase
    .from("bookmarks")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching bookmarks:", error.message);
    return [];
  }

  return (data as Bookmark[]) || [];
}

export async function getPublicBookmarksForHandle(handle: string): Promise<{
  profile: Profile | null;
  bookmarks: Bookmark[];
}> {
  const cleanHandle = handle.replace(/^@/, "").trim().toLowerCase();
  const supabase = createClient();

  // Find profile by handle
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("handle", cleanHandle)
    .maybeSingle();

  if (profileError || !profile) {
    return { profile: null, bookmarks: [] };
  }

  // Find public bookmarks for this profile
  const { data: bookmarks, error: bookmarksError } = await supabase
    .from("bookmarks")
    .select("*")
    .eq("user_id", profile.id)
    .eq("is_public", true)
    .order("created_at", { ascending: false });

  if (bookmarksError) {
    console.error("Error fetching public bookmarks:", bookmarksError.message);
    return { profile: profile as Profile, bookmarks: [] };
  }

  return {
    profile: profile as Profile,
    bookmarks: (bookmarks as Bookmark[]) || [],
  };
}

export async function createBookmark(
  title: string,
  url: string,
  isPublic: boolean
): Promise<{ success: boolean; error: string | null }> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  if (!title.trim() || !url.trim()) {
    return { success: false, error: "Title and URL are required." };
  }

  // Basic URL formatting
  let formattedUrl = url.trim();
  if (!/^https?:\/\//i.test(formattedUrl)) {
    formattedUrl = `https://${formattedUrl}`;
  }

  const supabase = createClient();
  const { error } = await supabase.from("bookmarks").insert({
    user_id: user.id,
    title: title.trim(),
    url: formattedUrl,
    is_public: isPublic,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/[handle]`);
  return { success: true, error: null };
}

export async function updateBookmark(
  id: string,
  title: string,
  url: string,
  isPublic: boolean
): Promise<{ success: boolean; error: string | null }> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  if (!title.trim() || !url.trim()) {
    return { success: false, error: "Title and URL are required." };
  }

  // Basic URL formatting
  let formattedUrl = url.trim();
  if (!/^https?:\/\//i.test(formattedUrl)) {
    formattedUrl = `https://${formattedUrl}`;
  }

  const supabase = createClient();
  const { error } = await supabase
    .from("bookmarks")
    .update({
      title: title.trim(),
      url: formattedUrl,
      is_public: isPublic,
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/[handle]`);
  return { success: true, error: null };
}

export async function deleteBookmark(id: string): Promise<{ success: boolean; error: string | null }> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const supabase = createClient();
  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/[handle]`);
  return { success: true, error: null };
}
