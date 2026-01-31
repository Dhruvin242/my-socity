export interface Society {
  id: string;
  name: string;
  address: string;
  description?: string;
  createdAt: string;
}

export interface Unit {
  id: string;
  societyId: string;
  number: string;
  floor: number;
  type: string;
  status: "occupied" | "vacant";
  ownerName?: string;
  ownerContact?: string;
  maintenanceAmount: number;
}

export interface MaintenanceRecord {
  id: string;
  societyId: string;
  unitId: string;
  month: number; // 1-12
  year: number;
  amount: number;
  paidAt: string;
  status: "PAID";
}

export interface UnitMaintenanceStatus extends Unit {
  paymentStatus: "PAID" | "PENDING";
  paidDate?: string;
}

export interface Expense {
  id: string;
  societyId: string;
  title: string;
  amount: number;
  date: string;
  category: string;
  description?: string;
  createdAt: string;
}

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: {
    name?: string[];
    address?: string[];
    description?: string[];
    number?: string[];
    floor?: string[];
    type?: string[];
    ownerName?: string[];
    ownerContact?: string[];
    maintenanceAmount?: string[];
    // Expense errors
    title?: string[];
    amount?: string[];
    date?: string[];
    category?: string[];
  };
  fieldValues?: any;
};
