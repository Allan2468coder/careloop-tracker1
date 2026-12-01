import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { logout } from "@/lib/actions/auth";
import { deactivateAccount } from "@/lib/actions/profile";
import ProfileForm from "@/components/ProfileForm";
import { prisma } from "@/lib/prisma";
import type { Role } from "@/lib/types";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-[#1F2933]">Profile</h1>
      <p className="mb-6 text-[#6B7280]">
        View and update your name and organization contact details.
      </p>
      <ProfileForm
        name={user.name}
        email={user.email}
        role={user.role as Role}
        org={user.org}
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <form action={logout}>
          <button
            type="submit"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-[#1F2933] hover:bg-slate-50"
          >
            Sign out
          </button>
        </form>
        <form action={deactivateAccount}>
          <button
            type="submit"
            className="rounded-md border border-[#8B3A2A]/40 px-4 py-2 text-sm font-medium text-[#8B3A2A] hover:bg-[#8B3A2A]/5"
          >
            Soft-delete account
          </button>
        </form>
      </div>
      <p className="mt-3 max-w-xl text-xs text-[#6B7280]">
        Soft-delete keeps your user row for audit history, sets{" "}
        <code>deactivatedAt</code>, and blocks future sign-in. Prefer a throwaway
        demo account if you test this.
      </p>
    </main>
  );
}
