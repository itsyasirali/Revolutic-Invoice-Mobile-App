export type ItemType = "Goods" | "Service";

export interface Item {
  id: string;
  userId?: string;
  type: ItemType;
  name: string;
  unit?: string;
  sellingPrice?: number;
  description?: string;
  status?: "Active" | "inActive";
  createdAt?: string;
  updatedAt?: string;
}

export interface ItemFormData {
  name: string;
  unit?: string;
  sellingPrice?: string;
  description?: string;
  status?: "Active" | "inActive";
}

export interface ItemTransaction {
  key: string;
  type: "Invoice" | "Quote";
  id: number;
  number: string;
  date: string;
  status: string;
  currency: string;
  customer: string;
  quantity: number;
  rate: number;
  amount: number;
}

export type ItemDetailTab = "Overview" | "Transactions" | "History";
