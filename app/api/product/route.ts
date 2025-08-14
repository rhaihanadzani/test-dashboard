import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("authorization");
    const body = await req.json();

    const upstream = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/web/v1/product`,
      body,
      {
        headers: {
          Authorization: token || "",
          "Content-Type": "application/json",
        },
      }
    );

    return NextResponse.json(upstream.data, { status: 200 });
  } catch (e: any) {
    console.error("Proxy /product POST error:", e?.message || e);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: e?.response?.status || 500 }
    );
  }
}
