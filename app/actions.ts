"use server";

import {
  createSociety,
  createUnit,
  payMaintenance,
  revertPayment,
  addExpense,
  deleteExpense,
  updateUnit,
  updateExpense,
} from "@/app/services/societyService";
import { revalidatePath } from "next/cache";
import { ActionState } from "@/app/types";

export async function addSociety(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const name = formData.get("name") as string;
  const address = formData.get("address") as string;
  const description = formData.get("description") as string;

  const errors: ActionState["errors"] = {};
  if (!name || name.trim().length < 3) {
    errors.name = ["Name must be at least 3 characters long."];
  }
  if (!address || address.trim().length < 5) {
    errors.address = ["Address must be at least 5 characters long."];
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Validation failed.",
      errors,
      fieldValues: { name, address, description },
    };
  }

  try {
    await createSociety({ name, address, description });
    revalidatePath("/");
    return {
      status: "success",
      message: "Society created successfully!",
      fieldValues: { name: "", address: "", description: "" },
    };
  } catch (error) {
    return {
      status: "error",
      message: "Failed to create society.",
      fieldValues: { name, address, description },
    };
  }
}

export async function addUnit(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const societyId = formData.get("societyId") as string;
  const number = formData.get("number") as string;
  const floor = formData.get("floor") as string;
  const type = formData.get("type") as string;
  const ownerName = formData.get("ownerName") as string;
  const ownerContact = formData.get("ownerContact") as string;
  const maintenanceAmount = formData.get("maintenanceAmount") as string;

  const errors: ActionState["errors"] = {};
  if (!number) errors.number = ["Unit number is required."];
  if (!floor) errors.floor = ["Floor number is required."];
  if (!type) errors.type = ["Unit type is required."];
  if (!ownerName) errors.ownerName = ["Owner Name is required."];
  if (!ownerContact) errors.ownerContact = ["Owner Contact is required."];
  if (!maintenanceAmount)
    errors.maintenanceAmount = ["Maintenance amount is required."];
  else if (parseFloat(maintenanceAmount) < 0)
    errors.maintenanceAmount = ["Amount cannot be negative."];

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Validation failed.",
      errors,
      fieldValues: {
        societyId,
        number,
        floor,
        type,
        ownerName,
        ownerContact,
        maintenanceAmount,
      },
    };
  }

  try {
    await createUnit({
      societyId,
      number,
      floor: parseInt(floor) || 0,
      type,
      status: "occupied", // Default to occupied if owner info is present
      ownerName,
      ownerContact,
      maintenanceAmount: parseFloat(maintenanceAmount),
    });

    revalidatePath(`/societies/${societyId}`);
    return {
      status: "success",
      message: "Unit added successfully!",
      fieldValues: {
        societyId,
        number: "",
        floor: "",
        type: "",
        ownerName: "",
        ownerContact: "",
        maintenanceAmount: "",
      },
    };
  } catch (error) {
    return {
      status: "error",
      message: "Failed to add unit.",
      fieldValues: {
        societyId,
        number,
        floor,
        type,
        ownerName,
        ownerContact,
        maintenanceAmount,
      },
    };
  }
}

export async function markAsPaid(
  societyId: string,
  unitId: string,
  month: number,
  year: number,
  amount: number,
) {
  try {
    await payMaintenance(societyId, unitId, month, year, amount);
    revalidatePath(`/societies/${societyId}/maintenance`);
  } catch (error) {
    console.error("Payment failed", error);
    // In a real app we'd return an error state
  }
}

export async function revertPaymentAction(
  societyId: string,
  unitId: string,
  month: number,
  year: number,
) {
  try {
    await revertPayment(societyId, unitId, month, year);
    revalidatePath(`/societies/${societyId}/maintenance`);
  } catch (error) {
    console.error("Revert failed", error);
  }
}

export async function addExpenseAction(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const societyId = formData.get("societyId") as string;
  const title = formData.get("title") as string;
  const amount = formData.get("amount") as string;
  const date = formData.get("date") as string;
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;

  const errors: ActionState["errors"] = {};
  if (!title) errors.title = ["Title is required."];
  if (!amount) errors.amount = ["Amount is required."];
  else if (parseFloat(amount) <= 0)
    errors.amount = ["Amount must be greater than 0."];
  if (!date) errors.date = ["Date is required."];
  if (!category) errors.category = ["Category is required."];

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Validation failed.",
      errors,
      fieldValues: {
        societyId,
        title,
        amount,
        date,
        category,
        description,
      },
    };
  }

  try {
    await addExpense(
      societyId,
      title,
      parseFloat(amount),
      date,
      category,
      description,
    );
    revalidatePath(`/societies/${societyId}/expenses`);
    return {
      status: "success",
      message: "Expense added successfully!",
      fieldValues: {
        societyId,
        title: "",
        amount: "",
        date: "",
        category: "",
        description: "",
      },
    };
  } catch (error) {
    return {
      status: "error",
      message: "Failed to add expense.",
      fieldValues: {
        societyId,
        title,
        amount,
        date,
        category,
        description,
      },
    };
  }
}

export async function deleteExpenseAction(
  societyId: string,
  expenseId: string,
) {
  try {
    await deleteExpense(expenseId);
    revalidatePath(`/societies/${societyId}/expenses`);
  } catch (error) {
    console.error("Delete expense failed", error);
  }
}

export async function editUnitAction(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const unitId = formData.get("unitId") as string;
  const societyId = formData.get("societyId") as string;
  const number = formData.get("number") as string;
  const floor = formData.get("floor") as string;
  const type = formData.get("type") as string;
  const ownerName = formData.get("ownerName") as string;
  const ownerContact = formData.get("ownerContact") as string;
  const maintenanceAmount = formData.get("maintenanceAmount") as string;

  const errors: ActionState["errors"] = {};
  if (!number) errors.number = ["Unit number is required."];
  if (!floor) errors.floor = ["Floor number is required."];
  if (!type) errors.type = ["Unit type is required."];
  if (!ownerName) errors.ownerName = ["Owner Name is required."];
  if (!ownerContact) errors.ownerContact = ["Owner Contact is required."];
  if (!maintenanceAmount)
    errors.maintenanceAmount = ["Maintenance amount is required."];
  else if (parseFloat(maintenanceAmount) < 0)
    errors.maintenanceAmount = ["Amount cannot be negative."];

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Validation failed.",
      errors,
      fieldValues: {
        unitId,
        societyId,
        number,
        floor,
        type,
        ownerName,
        ownerContact,
        maintenanceAmount,
      },
    };
  }

  try {
    await updateUnit(unitId, {
      number,
      floor: parseInt(floor) || 0,
      type,
      ownerName,
      ownerContact,
      maintenanceAmount: parseFloat(maintenanceAmount),
    });

    revalidatePath(`/societies/${societyId}`);
    return {
      status: "success",
      message: "Unit updated successfully!",
      fieldValues: {
        unitId,
        societyId,
        number,
        floor,
        type,
        ownerName,
        ownerContact,
        maintenanceAmount,
      },
    };
  } catch (error) {
    return {
      status: "error",
      message: "Failed to update unit.",
      fieldValues: {
        unitId,
        societyId,
        number,
        floor,
        type,
        ownerName,
        ownerContact,
        maintenanceAmount,
      },
    };
  }
}

export async function editExpenseAction(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const expenseId = formData.get("expenseId") as string;
  const societyId = formData.get("societyId") as string;
  const title = formData.get("title") as string;
  const amount = formData.get("amount") as string;
  const date = formData.get("date") as string;
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;

  const errors: ActionState["errors"] = {};
  if (!title) errors.title = ["Title is required."];
  if (!amount) errors.amount = ["Amount is required."];
  else if (parseFloat(amount) <= 0)
    errors.amount = ["Amount must be greater than 0."];
  if (!date) errors.date = ["Date is required."];
  if (!category) errors.category = ["Category is required."];

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Validation failed.",
      errors,
      fieldValues: {
        expenseId,
        societyId,
        title,
        amount,
        date,
        category,
        description,
      },
    };
  }

  try {
    await updateExpense(expenseId, {
      title,
      amount: parseFloat(amount),
      date,
      category,
      description,
    });
    revalidatePath(`/societies/${societyId}/expenses`);
    return {
      status: "success",
      message: "Expense updated successfully!",
      fieldValues: {
        expenseId,
        societyId,
        title,
        amount,
        date,
        category,
        description,
      },
    };
  } catch (error) {
    return {
      status: "error",
      message: "Failed to update expense.",
      fieldValues: {
        expenseId,
        societyId,
        title,
        amount,
        date,
        category,
        description,
      },
    };
  }
}
