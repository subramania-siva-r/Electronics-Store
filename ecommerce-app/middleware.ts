import { NextRequest, NextResponse } from "next/server";

const DEMO_BEARER_TOKEN = "Bearer demo-token";

export function middleware(request: NextRequest) {
  const authorization = request.headers.get("authorization");

  if (authorization !== DEMO_BEARER_TOKEN) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized. Provide a valid Bearer token.",
      },
      { status: 401 }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/orders/:path*"],
};
