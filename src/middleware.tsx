import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  console.log(req.nextUrl.pathname);
  console.log("Dashboard page");
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
