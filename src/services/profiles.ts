import type { NewProfile, Profile, ProfileUpdate, UserRole } from "@/types";
import { supabase } from "./supabase";




export async function getAllProfiles() {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("last_name", { ascending: true })
    .order("first_name", { ascending: true });

  return { data: data as Profile[] | null, error };
}

export async function getProfileById(profileId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", profileId)
    .maybeSingle();

  return { data: data as Profile | null, error };
}

export async function createProfile(profile: NewProfile) {
  const { data, error } = await supabase
    .from("profiles")
    .insert(profile)
    .select("*")
    .single();

  return { data: data as Profile | null, error };
}

export async function updateProfile(profileId: string, updates: ProfileUpdate) {
  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", profileId)
    .select("*")
    .maybeSingle();

  return { data: data as Profile | null, error };
}

export async function deleteProfile(profileId: string) {
  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("id", profileId);

  return { data: null, error };
}

export async function getProfilesByRole(role: UserRole) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", role)
    .order("last_name", { ascending: true })
    .order("first_name", { ascending: true });

  return { data: data as Profile[] | null, error };
}

export async function searchProfiles(query: string) {
  const escaped = query.replaceAll("\\", "\\\\").replaceAll('"', '\\"');
  const pattern = `"%${escaped}%"`;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .or(
      `first_name.ilike.${pattern},last_name.ilike.${pattern},email.ilike.${pattern},phone.ilike.${pattern}`,
    )
    .order("last_name", { ascending: true })
    .order("first_name", { ascending: true });

  return { data: data as Profile[] | null, error };
}
