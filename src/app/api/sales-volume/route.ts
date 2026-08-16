import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest
) {
  try {
    const { searchParams } = new URL(
      request.url
    );

    const year = searchParams.get("year");
    const month = searchParams.get("month");
    const plantId = searchParams.get("plantId");

    const sales = await prisma.salesVolume.findMany({
      where: {
        ...(year && {
          year: Number(year),
        }),

        ...(month && {
          month: Number(month),
        }),

        ...(plantId && {
          plantId,
        }),
      },

      include: {
        plant: true,
        product: true,
        customer: true,
      },

      orderBy: [
        {
          year: "desc",
        },
        {
          month: "desc",
        },
      ],
    });

    return NextResponse.json({
      success: true,
      total: sales.length,
      data: sales,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}