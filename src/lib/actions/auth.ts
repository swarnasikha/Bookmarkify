"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "../supabase/server";
import { Profile } from "../types";
import { Resend } from "resend";

export type AuthState = {
  error: string | null;
  success: boolean;
};

export async function signUp(prevState: AuthState | null, formData: FormData): Promise<AuthState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const handle = formData.get("handle") as string;

  if (!email || !password || !handle) {
    return { error: "All fields are required.", success: false };
  }

  // Clean the handle
  const cleanHandle = handle.replace(/^@/, "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
  if (cleanHandle.length < 3) {
    return { error: "Handle must be at least 3 characters long.", success: false };
  }

  const supabase = createClient();

  // 1. Check if the handle is already registered in our profiles table
  const { data: existingProfile, error: checkError } = await supabase
    .from("profiles")
    .select("handle")
    .eq("handle", cleanHandle)
    .maybeSingle();

  if (checkError) {
    return { error: "Failed to verify handle availability. Try again.", success: false };
  }

  if (existingProfile) {
    return { error: `Handle @${cleanHandle} is already taken.`, success: false };
  }

  // 2. Register user in Supabase Auth
  // We pass the handle inside options.data, which is captured by our SQL trigger 
  // to automatically insert a corresponding row in the public.profiles table.
  const { data: authData, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
      data: {
        handle: cleanHandle,
      },
    },
  });

  if (signUpError) {
    return { error: signUpError.message, success: false };
  }

  if (!authData.user) {
    return { error: "Signup succeeded but no user was returned.", success: false };
  }

  // Send welcome email via Resend
  const resend = new Resend(process.env.RESEND_API_KEY);
  
  try {
    const { data, error } = await resend.emails.send({
      from: 'Bookmarkify <onboarding@resend.dev>',
      to: email,
      subject: 'Welcome to Bookmarkify',
      html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
    });
    
    if (error) {
      console.error('Error sending welcome email via Resend:', error);
    } else {
      console.log('Welcome email successfully sent via Resend! Data:', data);
    }
  } catch (err) {
    console.error('Unexpected error while sending welcome email:', err);
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
  return { error: null, success: true };
}

export async function login(prevState: AuthState | null, formData: FormData): Promise<AuthState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required.", success: false };
  }

  const supabase = createClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) {
    return { error: signInError.message, success: false };
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
  return { error: null, success: true };
}

export async function logout() {
  const supabase = createClient();
  await supabase.auth.signOut();
  revalidatePath("/login");
  redirect("/login");
}

export async function getSessionUser(): Promise<Profile | null> {
  const supabase = createClient();
  
  // Get active auth user session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Retrieve user's public profile custom handle details
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  // Self-healing: If no profile exists (e.g. account created before the database trigger was set up),
  // create the profile record dynamically now.
  if (!profile) {
    const fallbackHandle = (user.user_metadata?.handle || user.email?.split("@")[0] || "user")
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "");
      
    const { data: newProfile, error: insertError } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        handle: fallbackHandle,
        email: user.email || "",
      })
      .select()
      .single();

    if (insertError) {
      console.error("Error creating fallback profile:", insertError.message);
      return null;
    }

    return newProfile as Profile;
  }

  return profile as Profile;
}
