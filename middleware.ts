export { auth as middleware } from "@/auth";

export const config = {
  // Include exact `/dashboard` and `/admin` — some path matchers only match nested segments.
  matcher: ["/dashboard", "/dashboard/:path*", "/admin", "/admin/:path*"],
};
