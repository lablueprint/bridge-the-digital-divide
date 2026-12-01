import type { Enums, Tables, TablesInsert, TablesUpdate } from "./database";

export type Class = Tables<"classes">; // a row from the table
export type NewClass = TablesInsert<"classes">; // for inserts
export type ClassUpdate = TablesUpdate<"classes">; // for updates
export type ClassType = Enums<"class_type">;
