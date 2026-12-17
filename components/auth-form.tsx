
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  function notify(text: string, error = false) {
    setMessage(text);
    setIsError(error);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/confirm`,
          },
        });

        if (error) throw error;

        if (data.session) {
          router.push("/dashboard");
          router.refresh();
          return;
        }

        setPending(true);
        notify(
          "Signup request submitted. Check your inbox and spam folder for the verification email. You can resend it below."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Something went wrong.",
        true
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!email.trim()) {
      notify("Enter your email address first.", true);
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: email.trim(),
        options: {
          emailRedirectTo: `${window.location.origin}/auth/confirm`,
        },
      });

      if (error) throw error;

      notify("A new verification email has been requested. Check your inbox and spam folder.");
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Could not resend the email.",
        true
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-xl dark:border-white/10 dark:bg-[#111827]">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {mode === "login"
            ? "Sign in to continue to HUMANLY AI."
            : "Join HUMANLY AI and improve your writing."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Email address
          </label>

          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-900 outline-none focus:border-blue-500 dark:border-white/10 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Password
          </label>

          <input
            type="password"
            required
            minLength={6}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 6 characters"
            className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-900 outline-none focus:border-blue-500 dark:border-white/10 dark:text-white"
          />
        </div>

        {message && (
          <p
            className={`rounded-xl p-3 text-sm ${
              isError
                ? "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300"
                : "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
            }`}
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : mode === "login"
              ? "Sign in"
              : "Create account"}
        </button>
      </form>

      {mode === "signup" && pending && (
        <div className="mt-5 rounded-xl border border-blue-200 p-4 text-center dark:border-blue-400/20">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Didn't receive the email?
          </p>

          <button
            type="button"
            onClick={handleResend}
            disabled={loading}
            className="mt-3 font-semibold text-blue-600 hover:underline disabled:opacity-50 dark:text-blue-400"
          >
            {loading ? "Sending..." : "Resend verification email"}
          </button>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        {mode === "login" ? "New to HUMANLY AI? " : "Already have an account? "}
        <Link
          href={mode === "login" ? "/signup" : "/login"}
          className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          {mode === "login" ? "Create account" : "Sign in"}
        </Link>
      </p>
    </div>
  );
}
