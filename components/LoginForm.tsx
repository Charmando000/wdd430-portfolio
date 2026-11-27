"use client";

import { useActionState } from "react";
import { authenticate } from "@/app/login/actions";

export default function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined
  );

  return (
    <form action={formAction} className="mt-8 space-y-5 rounded-lg bg-white p-6 shadow">
      <input type="hidden" name="redirectTo" value="/projects" />
      <div>
        <label htmlFor="email" className="mb-1 block font-medium text-gray-800">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block font-medium text-gray-800">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900" />
      </div>
      {errorMessage && <p role="alert" className="text-sm text-red-600">{errorMessage}</p>}
      <button type="submit" disabled={isPending}
        className="w-full rounded-md bg-blue-700 px-5 py-2 font-medium text-white hover:bg-blue-800 disabled:opacity-60">
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
