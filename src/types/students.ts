import type { Tables, TablesInsert, TablesUpdate } from "./database";

export type Student = Tables<"students">; // a row from the table
export type NewStudent = TablesInsert<"students">; // for inserts
export type StudentUpdate = TablesUpdate<"students">; // for updates
