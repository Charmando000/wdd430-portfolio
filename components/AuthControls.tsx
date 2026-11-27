import Link from "next/link";
import { auth, signOut } from "@/auth";

export default async function AuthControls() {
  const session = await auth();

  return (
    <div className="border-b border-slate-200 bg-slate-100">
      <div className="mx-auto flex max-w-5xl items-center justify-end gap-4 px-4 py-2 text-sm">
        {session?.user ? (
          <>
            <span className="text-slate-700">
              Signed in{session.user.name ? ` as ${session.user.name}` : ""}
            </span>
            <form action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}>
              <button type="submit" className="font-medium text-blue-700 hover:underline">Sign out</button>
            </form>
          </>
        ) : (
          <Link href="/login" className="font-medium text-blue-700 hover:underline">Owner sign in</Link>
        )}
      </div>
    </div>
  );
}
