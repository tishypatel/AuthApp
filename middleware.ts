// Exporting the default NextAuth middleware handles the token verification
export { default } from "next-auth/middleware";

// The matcher defines exactly which routes should be protected
export const config = {
  matcher: [
    /*
     * Match all request paths starting with:
     * - dashboard (e.g. /dashboard, /dashboard/settings, /dashboard/profile)
     */
    "/dashboard/:path*",
    
    // You can add more protected routes here later, like:
    // "/admin/:path*",
    // "/profile/:path*",
  ],
};