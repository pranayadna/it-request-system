import type { NextAuthConfig } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcrypt"

export const authConfig = {
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      async authorize(credentials) {
        // 🪄 DYNAMIC IMPORT: This prevents Webpack from bundling Prisma into the Edge runtime!
        const { prisma } = await import("./db")

        const { email, password } = credentials as { email: string; password: string }
        
        const user = await prisma.user.findUnique({ where: { email } })
        if (!user) return null

        const isValidPassword = await bcrypt.compare(password, user.passwordHash)
        if (!isValidPassword) return null

        return {
          id: user.id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id
        session.user.role = token.role
      }
      return session
    },
  },
  pages: {
    signIn: "/login",
  },
} satisfies NextAuthConfig