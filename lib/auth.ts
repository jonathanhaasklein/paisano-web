import type { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

// Single fixed admin user, seeded via env vars — no signup flow, no user
// table. See ADMIN_EMAIL / ADMIN_PASSWORD_HASH_B64 in .env. The hash is
// base64-encoded in transport because both Next.js's dotenv loader AND the
// Vercel CLI's `env add` perform $VAR-style expansion on raw values, and a
// bcrypt hash's `$2b$12$...` format gets silently mangled either way.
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
        const hashB64 = process.env.ADMIN_PASSWORD_HASH_B64;

        if (!adminEmail || !hashB64) {
          throw new Error("Admin credentials are not configured.");
        }
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        if (credentials.email !== adminEmail) {
          return null;
        }

        const adminPasswordHash = Buffer.from(hashB64, "base64").toString("utf8");
        const valid = await bcrypt.compare(credentials.password, adminPasswordHash);
        if (!valid) {
          return null;
        }

        return { id: "admin", email: adminEmail };
      },
    }),
  ],
};
