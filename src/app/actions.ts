"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "../lib/supabase";

export async function signIn(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) {
    throw new Error("Email and password are required.");
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    throw new Error(error.message);
  }
  revalidatePath("/");
}

export async function createNote(formData: FormData): Promise<void> {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  if (!title) {
    throw new Error("Title is required.");
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("Sign in before creating a note.");
  }

  const { error } = await supabase.from("notes").insert({
    user_id: user.id,
    title,
    content,
  });
  if (error) {
    throw new Error(error.message);
  }
  revalidatePath("/");
}

export async function deleteNote(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  if (!id) {
    throw new Error("Note id is required.");
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("notes").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
  revalidatePath("/");
}
