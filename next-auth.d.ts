import { DefaultSession, DefaultUser } from "next-auth";
import type { Role } from "@/app/generated/prisma/enums";
// import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  // 1. Extend the User type
  interface User extends DefaultUser {
    id: string; // Explicitly tell TS our ID is a number (Int in Prisma)
    role: Role;
  }

  // 2. Extend the Session type
  interface Session {
    user: {
      id: string;
      role: Role;
    } & DefaultSession["user"]; // Keeps name, email, image
  }
}

// 3. Extend the JWT type
declare module "@auth/core/jwt" {
  interface JWT {
    id: string;
    role: Role;
  }
}