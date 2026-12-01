import type { Tables, TablesInsert, TablesUpdate } from "./database";

export type Location = Tables<"locations">; // a row from the table
export type NewLocation = TablesInsert<"locations">; // for inserts
export type LocationUpdate = TablesUpdate<"locations">; // for updates
