import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      customer: "Customer A",
      volume: 45000,
    },
    {
      customer: "Customer B",
      volume: 32000,
    },
    {
      customer: "Customer C",
      volume: 28000,
    },
  ]);
}