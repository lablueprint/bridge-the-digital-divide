import type { Tables, TablesInsert, TablesUpdate } from "./database";

export type Enrollment = Tables<"enrollments">; // a row from the table
export type NewEnrollment = TablesInsert<"enrollments">; // for inserts
export type EnrollmentUpdate = TablesUpdate<"enrollments">; // for updates
