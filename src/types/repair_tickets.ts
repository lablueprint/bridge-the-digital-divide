import type { Enums, Tables, TablesInsert, TablesUpdate } from "./database";

export type RepairTicket = Tables<"repair_tickets">; // a row from the table
export type NewRepairTicket = TablesInsert<"repair_tickets">; // for inserts
export type RepairTicketUpdate = TablesUpdate<"repair_tickets">; // for updates

export type RepairStatus = Enums<"repair_status">; // "received" | "quoted" | ...
