import { NextResponse } from "next/server";
import path from "path";
import * as XLSX from "xlsx";

export async function GET(req: Request) {
  const url = new URL(req.url);

  const province =
    url.searchParams.get("province");

  const filePath = path.join(
    process.cwd(),
    "src/data/sales_volume.xlsx"
  );

  const workbook =
    XLSX.readFile(filePath);

  const sheet =
    workbook.Sheets["Sales"];

  const rows =
    XLSX.utils.sheet_to_json<any>(sheet);

  const filtered = province
    ? rows.filter(
        (r) => r.Province === province
      )
    : rows;

  const salesVolume = filtered.reduce(
    (sum, row) => sum + Number(row.Volume),
    0
  );

  const revenue = filtered.reduce(
    (sum, row) => sum + Number(row.Revenue),
    0
  );

  return NextResponse.json({
    salesVolume,
    revenue,
  });
}