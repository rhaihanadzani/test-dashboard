import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("firebase_token")?.value;
  const { pathname } = req.nextUrl;

  if (
    token &&
    (pathname.startsWith("/login") || pathname.startsWith("/register"))
  ) {
    return NextResponse.redirect(new URL("/products", req.url));
  }

  if (
    !token &&
    (pathname === "/" ||
      pathname.startsWith("/products") ||
      pathname.startsWith("/product"))
  ) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/register", "/products/:path*", "/product/:path*"],
};
