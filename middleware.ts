import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("user")?.value;
  const pathname = req.nextUrl.pathname;

  // Bỏ qua static files, images, favicon, api
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)
  ) {
    return NextResponse.next();
  }

  // Các trang PUBLIC (không cần đăng nhập)
  const publicPaths = ["/", "/login"];
  if (publicPaths.includes(pathname)) {
    return NextResponse.next();
  }

  // Tất cả các trang khác BẮT BUỘC đăng nhập
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};