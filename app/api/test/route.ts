import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const token = req.headers.get("authorization");

  console.log("token", token);
  return NextResponse.json(
    { message: "Hello from Next.js API!" },
    { status: 200 }
  );
}
