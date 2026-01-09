"use client";
import { ColumnDef } from "@tanstack/react-table";

export type Client = {
  id: number;
  name: string;
  email: string;
  cpf: string;
  address: {
    street: string;
    number: string;
    complement: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
  phone: string;
  registrationDate: string;
  status: string;
  totalPurchases: number;
  lastPurchase: string;
  totalOrders: number;
};

export const columns: ColumnDef<Client>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  {
    accessorKey: "totalPurchases",
    header: "Total Purchases",
  },
  {
    accessorKey: "lastPurchase",
    header: "Last Purchase",
  },
  {
    accessorKey: "totalOrders",
    header: "Total Orders",
  },
];
