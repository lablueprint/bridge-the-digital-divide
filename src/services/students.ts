import { supabase } from "./supabase";
import type { Student, NewStudent, StudentUpdate } from "@/types";

export const studentsService = {
  /** Get the information for a single student */
  async getStudentDetails(studentId: string) {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .eq("student_id", studentId)
      .single();

    return { data: data as Student | null, error };
  },

  /** Create a new student row from a student object */
  async createStudentDetails(student: NewStudent) {
    const { data, error } = await supabase
      .from("students")
      .insert(student)
      .select()
      .single();

    return { data: data as Student | null, error };
  },

  /** Update a student record */
  async updateStudentDetails(studentId: string, updates: StudentUpdate) {
    const { data, error } = await supabase
      .from("students")
      .update(updates)
      .eq("student_id", studentId)
      .select()
      .single();

    return { data: data as Student | null, error };
  },

  /** Get all student records */
  async getAllStudents() {
    const { data, error } = await supabase.from("students").select("*");

    return { data: data as Student[] | null, error };
  },

  /** Delete a single student */
  async deleteStudent(studentId: string) {
    const { error } = await supabase
      .from("students")
      .delete()
      .eq("student_id", studentId);

    return { data: null, error };
  },
};
