import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { rateLimit } from "./ratelimit";
import { getAuthUrl } from "./site-url";

process.env.NEXTAUTH_URL = getAuthUrl().origin;

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(creds, req) {
        const ip = (req.headers?.["x-forwarded-for"] as string | undefined)?.split(",")[0] ?? "unknown";
        if (!rateLimit(`login:${ip}`, 5, 15 * 60_000)) return null;
        if (!creds?.email?.trim() || !creds?.password) return null;
        const admin = await prisma.admin.findFirst({
          where: { email: { equals: creds.email.trim(), mode: "insensitive" } },
        });
        if (!admin || !(await bcrypt.compare(creds.password, admin.password))) return null;
        return { id: admin.id, email: admin.email };
      },
    }),
  ],
};
