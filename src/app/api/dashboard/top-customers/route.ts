import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const result =
    await prisma.salesVolume.groupBy({
      by: ["customerId"],

      _sum: {
        volume: true,
      },

      orderBy: {
        _sum: {
          volume: "desc",
        },
      },

      take: 10,
    });

  return NextResponse.json(result);
}