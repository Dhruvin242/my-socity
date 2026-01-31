import { supabase } from "@/app/lib/supabase";
import {
  Society,
  Unit,
  MaintenanceRecord,
  UnitMaintenanceStatus,
} from "@/app/types";

export const getSocieties = async (): Promise<Society[]> => {
  const { data, error } = await supabase
    .from("societies")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching societies:", error);
    return [];
  }

  // Map snake_case database fields to camelCase interface if necessary
  // (Supabase returns JSON which matches TS interfaces if column names match or we map them)
  // For simplicity here, assuming DB columns match or we map them manually:
  return data.map((d: any) => ({
    id: d.id,
    name: d.name,
    address: d.address,
    description: d.description,
    createdAt: d.created_at,
  }));
};

export const getSocietyById = async (id: string): Promise<Society | null> => {
  const { data, error } = await supabase
    .from("societies")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;

  return {
    id: data.id,
    name: data.name,
    address: data.address,
    description: data.description,
    createdAt: data.created_at,
  };
};

export const createSociety = async (
  society: Omit<Society, "id" | "createdAt">,
): Promise<Society> => {
  const { data, error } = await supabase
    .from("societies")
    .insert([
      {
        name: society.name,
        address: society.address,
        description: society.description,
      },
    ])
    .select()
    .single();

  if (error) throw new Error(error.message);

  return {
    id: data.id,
    name: data.name,
    address: data.address,
    description: data.description,
    createdAt: data.created_at,
  };
};

export const getUnits = async (societyId: string): Promise<Unit[]> => {
  const { data, error } = await supabase
    .from("units")
    .select("*")
    .eq("society_id", societyId)
    .order("number", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data.map((d: any) => ({
    id: d.id,
    societyId: d.society_id,
    number: d.number,
    floor: d.floor,
    type: d.type,
    status: d.status,
    ownerName: d.owner_name,
    ownerContact: d.owner_contact,
    maintenanceAmount: d.maintenance_amount,
  }));
};

export const createUnit = async (unit: Omit<Unit, "id">): Promise<Unit> => {
  const { data, error } = await supabase
    .from("units")
    .insert([
      {
        society_id: unit.societyId,
        number: unit.number,
        floor: unit.floor,
        type: unit.type,
        status: unit.status,
        owner_name: unit.ownerName,
        owner_contact: unit.ownerContact,
        maintenance_amount: unit.maintenanceAmount,
      },
    ])
    .select()
    .single();

  if (error) throw new Error(error.message);

  return {
    id: data.id,
    societyId: data.society_id,
    number: data.number,
    floor: data.floor,
    type: data.type,
    status: data.status,
    ownerName: data.owner_name,
    ownerContact: data.owner_contact,
    maintenanceAmount: data.maintenance_amount,
  };
};

export const getMaintenanceStats = async (
  societyId: string,
  month: number,
  year: number,
): Promise<UnitMaintenanceStatus[]> => {
  // 1. Get all units for society
  const { data: units, error: unitsError } = await supabase
    .from("units")
    .select("*")
    .eq("society_id", societyId)
    .order("number");

  if (unitsError) return [];

  // 2. Get paid records for this month/year
  const { data: records, error: recordsError } = await supabase
    .from("maintenance_records")
    .select("*")
    .eq("society_id", societyId)
    .eq("month", month)
    .eq("year", year);

  if (recordsError) return [];

  // 3. Merge data
  return units.map((u: any) => {
    const record = records.find((r: any) => r.unit_id === u.id);
    return {
      id: u.id,
      societyId: u.society_id,
      number: u.number,
      floor: u.floor,
      type: u.type,
      status: u.status,
      ownerName: u.owner_name,
      ownerContact: u.owner_contact,
      maintenanceAmount: u.maintenance_amount,
      paymentStatus: record ? "PAID" : "PENDING",
      paidDate: record?.paid_at,
    };
  });
};

export const payMaintenance = async (
  societyId: string,
  unitId: string,
  month: number,
  year: number,
  amount: number,
): Promise<void> => {
  // Check existence is handled by Unique Constraint in DB usually, but we can double check or just insert
  // Since we defined unique(unit_id, month, year), duplicate insert will fail/do nothing.

  const { error } = await supabase.from("maintenance_records").insert([
    {
      society_id: societyId,
      unit_id: unitId,
      month,
      year,
      amount,
      status: "PAID",
      paid_at: new Date().toISOString(),
    },
  ]);

  if (error) {
    // If error code is unique violation, we can ignore or throw
    if (error.code !== "23505") {
      console.error("Payment Error", error);
      throw new Error(error.message);
    }
  }
};

export const revertPayment = async (
  societyId: string,
  unitId: string,
  month: number,
  year: number,
): Promise<void> => {
  console.log("Reverting payment for unit:", societyId, unitId, month, year);
  const { error } = await supabase
    .from("maintenance_records")
    .delete()
    .eq("society_id", societyId)
    .eq("unit_id", unitId)
    .eq("month", month)
    .eq("year", year)
    .select();

  if (error) {
    console.error("Revert Error Details:", error);
    throw new Error(`Failed to revert payment: ${error.message}`);
  }
};

export const getTotalSocietyCollection = async (
  societyId: string,
): Promise<number> => {
  const { data, error } = await supabase
    .from("maintenance_records")
    .select("amount")
    .eq("society_id", societyId);

  if (error) {
    console.error("Error fetching total collection:", error);
    return 0;
  }

  // Sum up all amounts
  return data.reduce((acc, record: any) => acc + (record.amount || 0), 0);
};

export const getExpenses = async (societyId: string): Promise<any[]> => {
  const { data, error } = await supabase
    .from("expenses")
    .select("*")
    .eq("society_id", societyId)
    .order("date", { ascending: false });

  if (error) {
    console.error("Error fetching expenses:", error);
    return [];
  }

  return data.map((d: any) => ({
    id: d.id,
    societyId: d.society_id,
    title: d.title,
    amount: d.amount,
    date: d.date,
    category: d.category,
    description: d.description,
    createdAt: d.created_at,
  }));
};

export const addExpense = async (
  societyId: string,
  title: string,
  amount: number,
  date: string,
  category: string,
  description?: string,
): Promise<void> => {
  const { error } = await supabase.from("expenses").insert([
    {
      society_id: societyId,
      title,
      amount,
      date,
      category,
      description,
    },
  ]);

  if (error) {
    console.error("Error adding expense:", error);
    throw new Error(error.message);
  }
};

export const deleteExpense = async (expenseId: string): Promise<void> => {
  const { error } = await supabase
    .from("expenses")
    .delete()
    .eq("id", expenseId);

  if (error) {
    console.error("Error deleting expense:", error);
    throw new Error(error.message);
  }
};

export const updateUnit = async (
  unitId: string,
  unit: Partial<Omit<Unit, "id" | "societyId">>,
): Promise<Unit> => {
  const { data, error } = await supabase
    .from("units")
    .update({
      number: unit.number,
      floor: unit.floor,
      type: unit.type,
      status: unit.status,
      owner_name: unit.ownerName,
      owner_contact: unit.ownerContact,
      maintenance_amount: unit.maintenanceAmount,
    })
    .eq("id", unitId)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return {
    id: data.id,
    societyId: data.society_id,
    number: data.number,
    floor: data.floor,
    type: data.type,
    status: data.status,
    ownerName: data.owner_name,
    ownerContact: data.owner_contact,
    maintenanceAmount: data.maintenance_amount,
  };
};

export const updateExpense = async (
  expenseId: string,
  expense: {
    title: string;
    amount: number;
    date: string;
    category: string;
    description?: string;
  },
): Promise<void> => {
  const { error } = await supabase
    .from("expenses")
    .update({
      title: expense.title,
      amount: expense.amount,
      date: expense.date,
      category: expense.category,
      description: expense.description,
    })
    .eq("id", expenseId);

  if (error) {
    console.error("Error updating expense:", error);
    throw new Error(error.message);
  }
};
