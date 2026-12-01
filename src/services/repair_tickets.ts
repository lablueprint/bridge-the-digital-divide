import { supabase } from "./supabase";
import type {
  RepairTicket,
  NewRepairTicket,
  RepairStatus,
  RepairTicketUpdate,
} from "@/types";

export const repairTicketsService = {
  async createTicket(newTicket: NewRepairTicket) {
    const { data, error } = await supabase
      .from("repair_tickets")
      .insert(newTicket)
      .select()
      .single();

    return { data: data as RepairTicket | null, error };
  },

  async getTicketById(ticketId: string) {
    const { data, error } = await supabase
      .from("repair_tickets")
      .select("*")
      .eq("id", ticketId)
      .single();

    return { data: data as RepairTicket | null, error };
  },

  async getAllTickets() {
    const { data, error } = await supabase
      .from("repair_tickets")
      .select("*")
      .order("created_at", { ascending: false });

    return { data: data as RepairTicket[] | null, error };
  },

  async getTicketsForProfile(profileId: string) {
    const { data, error } = await supabase
      .from("repair_tickets")
      .select("*")
      .eq("profile_id", profileId)
      .order("created_at", { ascending: false });

    return { data: data as RepairTicket[] | null, error };
  },

  async getTicketsByStatus(status: RepairStatus) {
    const { data, error } = await supabase
      .from("repair_tickets")
      .select("*")
      .eq("status", status)
      .order("created_at", { ascending: true });

    return { data: data as RepairTicket[] | null, error };
  },

  async updateTicket(ticketId: string, updates: RepairTicketUpdate) {
    const { data, error } = await supabase
      .from("repair_tickets")
      .update(updates)
      .eq("id", ticketId)
      .select()
      .single();

    return { data: data as RepairTicket | null, error };
  },

  async updateTicketStatus(ticketId: string, status: RepairStatus) {
    const { data, error } = await supabase
      .from("repair_tickets")
      .update({ status: status })
      .eq("id", ticketId)
      .select()
      .single();

    return { data: data as RepairTicket | null, error };
  },

  async assignTechnician(ticketId: string, technicianId: string) {
    const { data, error } = await supabase
      .from("repair_tickets")
      .update({ technician_id: technicianId })
      .eq("id", ticketId)
      .select()
      .single();

    return { data: data as RepairTicket | null, error };
  },

  async deleteTicket(ticketId: string) {
    const { error } = await supabase
      .from("repair_tickets")
      .delete()
      .eq("id", ticketId);

    return { data: null, error };
  },
};
