import { supabase } from "./supabase";
import type { Enrollment } from "@/types";

export const enrollmentsService = {
  /** Enroll a student in a class */
  async enrollStudent(studentId: string, classId: string) {
    const { data, error } = await supabase
      .from("enrollments")
      .insert({ student_id: studentId, class_id: classId })
      .select()
      .single();

    return { data: data as Enrollment | null, error };
  },

  /** Unenroll a student from a class */
  async unenrollStudent(studentId: string, classId: string) {
    const { error } = await supabase
      .from("enrollments")
      .delete()
      .eq("student_id", studentId)
      .eq("class_id", classId);

    return { data: null, error };
  },

  /** Get the list of students signed up for a class */
  async getRoster(classId: string) {
    const { data, error } = await supabase
      .from("enrollments")
      .select("*")
      .eq("class_id", classId);

    return { data: data as Enrollment[] | null, error };
  },

  /** Get the list of classes a student is signed up for */
  async getClassesForStudent(studentId: string) {
    const { data, error } = await supabase
      .from("enrollments")
      .select("*")
      .eq("student_id", studentId);

    return { data: data as Enrollment[] | null, error };
  },
};
