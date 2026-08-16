import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const result =
    await prisma.salesVolume.groupBy({
      by: ["year", "month"],

      _sum: {
        volume: true,
        revenue: true,
      },

      orderBy: [
        {
          year: "asc",
        },
        {
          month: "asc",
        },
      ],
    });

  return NextResponse.json(result);
}