import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const pathname = req.nextUrl.pathname;

        // Admin routes protection
        if (pathname.startsWith("/admin") && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        // Teacher routes protection
        if (pathname.startsWith("/teacher") && token?.role !== "teacher" && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        // Student routes protection
        if (pathname.startsWith("/student") && token?.role !== "student" && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
);

export const config = {
    matcher: ["/admin/:path*", "/teacher/:path*", "/student/:path*"],
};
