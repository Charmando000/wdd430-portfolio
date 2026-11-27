import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <Link href="/" className="text-blue-600 hover:underline">← Back to portfolio</Link>
      <h1 className="mt-5 text-3xl font-bold text-gray-900">Sign in</h1>
      <p className="mt-2 text-gray-600">Sign in to manage the projects in your portfolio.</p>
      <LoginForm />
    </main>
  );
}
