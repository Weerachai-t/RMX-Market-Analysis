import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const data = await prisma.salesVolume.findMany({
    include: {
      plant: true,
    },
  });

  return NextResponse.json(data);
}