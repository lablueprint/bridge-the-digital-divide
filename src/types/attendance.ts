import type { Tables, TablesInsert, TablesUpdate } from "./database";

export type Attendance = Tables<"attendance">; // a row from the table
export type NewAttendance = TablesInsert<"attendance">; // for inserts
export type AttendanceUpdate = TablesUpdate<"attendance">; // for updates
