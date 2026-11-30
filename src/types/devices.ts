import type { Tables, TablesInsert, TablesUpdate } from "./database";

export type Device = Tables<"devices">;            // a row from the table
export type NewDevice = TablesInsert<"devices">;   // for inserts
export type DeviceUpdate = TablesUpdate<"devices">; // for updates