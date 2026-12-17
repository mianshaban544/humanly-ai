
import Link from "next/link";
import AuthForm from "@/components/auth-form";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12 dark:bg-[#080d19]">
      <Link href="/" className="mb-8 text-2xl font-bold text-gray-900 dark:text-white">
        HUMANLY <span className="text-blue-600">AI</span>
      </Link>

      <AuthForm mode="signup" />

      <Link href="/" className="mt-8 text-sm text-gray-500 hover:text-blue-600">
        Back to home
      </Link>
    </main>
  );
}
