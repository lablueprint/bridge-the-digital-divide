import { supabase } from "./supabase";
import { Device, NewDevice, DeviceUpdate } from "@/types";



export const devicesService = {


  async getAllDevices(){
    const {data, error} = await supabase
      .from("devices")
      .select("*")


    return { data: data as Device[] | null, error };

  },

  async getDeviceById(id: string){
    const {data, error} = await supabase
      .from("devices")
      .select("*")
      .eq("id", id)
      .single();

    return {data: data as Device[] | null, error };



  },

  async createDevice(newDevice : NewDevice){
    const {data, error} = await supabase
      .from("devices")
      .insert(newDevice)
      .select()
      .single();


    return {data: data as Device[] | null, error };


  },

  async updateDevice(id : string, updates : DeviceUpdate){

    const {data, error} = await supabase
      .from ("devices")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    
      return { data: data as Device | null, error };

  },

  async deleteDevice(id: string){
    const {data, error} = await supabase
      .from("devices")
      .delete()
      .eq("id", id)
      
      return {data: null, error}

  }


}



