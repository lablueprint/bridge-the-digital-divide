import { supabase } from "./supabase";
import type { Attendance } from "@/types";

export const attendanceService = {
  /** Check a student in to a class */
  async checkIn(studentId: string, classId: string) {
    const { data, error } = await supabase
      .from("attendance")
      .insert({ student_id: studentId, class_id: classId })
      .select()
      .single();

    return { data: data as Attendance | null, error };
  },

  /** Get the list of students that checked in to a class */
  async getAttendanceForClass(classId: string) {
    const { data, error } = await supabase
      .from("attendance")
      .select("*")
      .eq("class_id", classId);

    return { data: data as Attendance[] | null, error };
  },

  /** Revert a student's check-in by deleting the record */
  async revertCheckIn(studentId: string, classId: string) {
    const { error } = await supabase
      .from("attendance")
      .delete()
      .eq("student_id", studentId)
      .eq("class_id", classId);

    return { data: null, error };
  },
};
