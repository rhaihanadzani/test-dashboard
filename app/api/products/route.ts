import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const q = url.searchParams.toString();
    const token = req.headers.get("authorization");

    const upstream = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/api/web/v1/products${
        q ? `?${q}` : ""
      }`,
      { headers: { Authorization: token } }
    );

    return NextResponse.json(upstream.data, { status: 200 });
  } catch (e: any) {
    console.error("Proxy /products error:", e?.message || e);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
