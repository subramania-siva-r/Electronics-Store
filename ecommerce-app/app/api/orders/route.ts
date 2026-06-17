import { NextResponse } from "next/server";

type Order = {
  id: number;
  customer: string;
  total: number;
  status: "pending" | "shipped";
};

const MOCK_ORDERS: Order[] = [
  { id: 101, customer: "Asha", total: 2499, status: "pending" },
  { id: 102, customer: "Ravi", total: 799, status: "shipped" },
];

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      count: MOCK_ORDERS.length,
      data: MOCK_ORDERS,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
