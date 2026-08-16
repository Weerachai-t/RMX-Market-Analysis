import { NextResponse } from "next/server";

export async function POST(
  request: Request
) {
  const body = await request.json();

  if (
    body.username === "admin" &&
    body.password === "123456"
  ) {
    return NextResponse.json({
      success: true,
    });
  }

  return NextResponse.json({
    success: false,
    message: "Invalid username or password",
  });
}