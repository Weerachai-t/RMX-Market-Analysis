import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const result =
    await prisma.salesVolume.groupBy({
      by: ["plantId"],

      _sum: {
        volume: true,
        revenue: true,
      },
    });

  const plants =
    await prisma.plant.findMany();

  const data = result.map((row) => {
    const plant = plants.find(
      (p) => p.id === row.plantId
    );

    return {
      plant: plant?.name,
      volume: row._sum.volume,
      revenue: row._sum.revenue,
    };
  });

  return NextResponse.json(data);
}
