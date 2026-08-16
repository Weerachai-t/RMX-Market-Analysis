import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const result =
      await prisma.salesVolume.aggregate({
        _sum: {
          volume: true,
          revenue: true,
        },
      });

    const customerCount =
      await prisma.customer.count();

    const plantCount =
      await prisma.plant.count();

    return NextResponse.json({
      salesVolume:
        result._sum.volume ?? 0,

      revenue:
        result._sum.revenue ?? 0,

      customers: customerCount,

      plants: plantCount,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}
``