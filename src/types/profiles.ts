import type { Enums, Tables, TablesInsert, TablesUpdate } from "./database";

export type Profile = Tables<"profiles">; // a row from the table
export type NewProfile = TablesInsert<"profiles">; // for inserts
export type ProfileUpdate = TablesUpdate<"profiles">; // for updates
export type UserRole = Enums<"user_role">; // "student" | "admin" | ...
