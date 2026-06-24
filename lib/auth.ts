import type { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

// Single fixed admin user, seeded via env vars — no signup flow, no user
// table. See ADMIN_EMAIL / ADMIN_PASSWORD_HASH in .env.
export const authOptions: AuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminEmail || !adminPasswordHash) {
          throw new Error("Admin credentials are not configured.");
        }
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        if (credentials.email !== adminEmail) {
          return null;
        }

        const valid = await bcrypt.compare(credentials.password, adminPasswordHash);
        if (!valid) {
          return null;
        }

        return { id: "admin", email: adminEmail };
      },
    }),
  ],
};
