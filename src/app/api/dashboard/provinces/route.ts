import { NextResponse } from "next/server";
import path from "path";
import * as XLSX from "xlsx";

export async function GET() {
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

  const provinces = [
    ...new Set(
      rows.map((r) => r.Province)
    ),
  ];

  return NextResponse.json(provinces);
}
