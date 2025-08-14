import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = req.headers.get("authorization");
    const body = await req.json();
    const productId = params.id;

    if (!productId) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    const upstream = await axios.put(
      `${process.env.NEXT_PUBLIC_API_URL}/api/web/v1/product?product_id=${productId}`,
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
    console.error("Proxy /product/[id] PUT error:", e?.message || e);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: e?.response?.status || 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = req.headers.get("authorization");
    const productId = params.id;

    if (!productId) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    const upstream = await axios.delete(
      `${process.env.NEXT_PUBLIC_API_URL}/api/web/v1/product?product_id=${productId}`,
      {
        headers: {
          Authorization: token || "",
        },
      }
    );

    return NextResponse.json(upstream.data, { status: 200 });
  } catch (e: any) {
    console.error("Proxy /product/[id] DELETE error:", e?.message || e);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: e?.response?.status || 500 }
    );
  }
}
