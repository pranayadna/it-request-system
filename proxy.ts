import NextAuth from "next-auth"
import { NextResponse } from "next/server"
import { authConfig } from "./lib/auth.config"

// Initialize a lightweight auth instance specifically for the Edge/Proxy runtime
const { auth } = NextAuth(authConfig)

export default auth((req) => {
  const session = req.auth
  const pathname = req.nextUrl.pathname

  // 1. Authentication Check
  if (!session) {
    const loginUrl = new URL("/login", req.url)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  // 2. Authorization (RBAC) Check
  if (pathname.startsWith("/admin")) {
    if (session.user.role !== "IT_ADMIN") {
      return NextResponse.redirect(new URL("/unauthorized", req.url))
    }
  }

  // 3. All clear
  return NextResponse.next()
})

// Note: In Next.js 16, the matcher config still goes in this file!
export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
}