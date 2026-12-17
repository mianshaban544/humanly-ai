export const instant = false;

import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "@/components/logout-button";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    redirect("/login");
  }

  const email = data.claims.email as string | undefined;

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#080d19]">
      <header className="border-b border-gray-200 bg-white px-6 py-5 dark:border-white/10 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-900 dark:text-white">
            HUMANLY <span className="text-blue-600">AI</span>
          </Link>

          <LogoutButton />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10">
          <p className="text-sm font-medium text-blue-600">YOUR WORKSPACE</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            Welcome to your Dashboard
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Signed in as {email ?? "User"}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "AI Humanizer", description: "Make your writing sound natural.", href: "/#humanizer" },
            { title: "AI Detector", description: "Analyze your text for AI patterns.", href: "/#detector" },
            { title: "AI Paraphraser", description: "Rewrite text in a fresh way.", href: "/#paraphraser" },
            { title: "Grammar Checker", description: "Improve grammar and clarity.", href: "/#grammar" },
          ].map((tool) => (
            <Link
              key={tool.title}
              href={tool.href}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-blue-500 dark:border-white/10 dark:bg-[#111827]"
            >
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {tool.title}
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {tool.description}
              </p>
              <p className="mt-5 text-sm font-semibold text-blue-600">
                Open tool →
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
