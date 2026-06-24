import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SignOutButton } from "./sign-out-button";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  return (
    <main className="flex flex-1 flex-col gap-4 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Panel de admin</h1>
        <SignOutButton />
      </div>
      <p className="text-sm text-black/60">
        Sesión activa: {session?.user?.email}
      </p>
      <p className="text-sm text-black/60">
        El editor de artículos llega en el siguiente paso.
      </p>
    </main>
  );
}
