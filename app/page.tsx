
"use client";

import { useState } from "react";
import Link from "next/link";

const tools = [
  {
    name: "AI Humanizer",
    icon: "✍️",
    description: "Make AI text sound natural",
  },
  {
    name: "AI Detector",
    icon: "🔍",
    description: "Analyze AI writing patterns",
  },
  {
    name: "Paraphraser",
    icon: "🔄",
    description: "Rewrite without losing meaning",
  },
  {
    name: "Grammar Checker",
    icon: "✓",
    description: "Improve grammar and clarity",
  },
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("AI Humanizer");
  const [input, setInput] = useState("");
  const [notice, setNotice] = useState("");

  return (
    <main className={dark ? "dark min-h-screen" : "min-h-screen"}>
      <div className="min-h-screen bg-[#f8f9fc] text-slate-900 transition-colors dark:bg-[#090d18] dark:text-white">

        {/* Navbar */}
        <nav className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#090d18]/90">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500 text-xl font-black text-white">
                H
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                HUMANLY<span className="text-violet-600"> AI</span>
              </span>
            </Link>

            <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
              <a href="#tools" className="hover:text-violet-600">AI Tools</a>
              <a href="#how" className="hover:text-violet-600">How it works</a>
              <a href="#features" className="hover:text-violet-600">Features</a>
              <a href="#pricing" className="hover:text-violet-600">Pricing</a>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDark(!dark)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-lg dark:border-white/10"
                aria-label="Toggle theme"
              >
                {dark ? "☀️" : "🌙"}
              </button>

              <Link
                href="/login"
                className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-white/10 sm:block"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-600/20 hover:bg-violet-700"
              >
                Get Started
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="relative overflow-hidden px-5 pb-16 pt-20 text-center sm:pt-28">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-500/15 blur-[110px]" />

          <div className="relative mx-auto max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
              ✨ YOUR SMART AI WRITING ASSISTANT
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Write better.
              <br />
              <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-500 bg-clip-text text-transparent">
                Sound more human.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
              Improve your writing with intelligent AI tools. Humanize,
              analyze, rewrite and polish your text — all in one place.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/signup"
                className="rounded-xl bg-violet-600 px-7 py-3.5 font-bold text-white shadow-xl shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700"
              >
                Try it for free →
              </Link>

              <a
                href="#tools"
                className="rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-bold transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                Explore AI Tools
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
              <span>✓ Easy to use</span>
              <span>✓ Multiple writing tools</span>
              <span>✓ Free to get started</span>
            </div>
          </div>
        </section>

        {/* Workspace */}
        <section
          id="workspace"
          className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-24"
        >
          <div className="mb-7 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
              Writing workspace
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Your writing starts here.
            </h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400">
              Choose a tool and get ready to improve your text.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#111827]">
            <div className="flex flex-wrap gap-2 border-b border-slate-200 p-3 dark:border-white/10">
              {tools.map((tool) => (
                <button
                  key={tool.name}
                  onClick={() => {
                    setActive(tool.name);
                    setNotice("");
                  }}
                  className={`rounded-xl px-4 py-3 text-sm font-bold transition ${
                    active === tool.name
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                      : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="mr-2">{tool.icon}</span>
                  {tool.name}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2">
              <div className="border-b border-slate-200 p-5 dark:border-white/10 md:border-b-0 md:border-r">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-bold">Your text</span>
                  <span className="text-xs text-slate-400">
                    {input.length} characters
                  </span>
                </div>

                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Paste or type your text here..."
                  className="min-h-64 w-full resize-y bg-transparent text-sm leading-7 outline-none placeholder:text-slate-400"
                />

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">
                  <span className="text-xs text-slate-400">
                    {input.trim()
                      ? input.trim().split(/\s+/).length
                      : 0}{" "}
                    words
                  </span>

                  <button
                    onClick={() => setInput("")}
                    className="text-xs font-semibold text-slate-500 hover:text-violet-600"
                  >
                    Clear text
                  </button>
                </div>
              </div>

              <div className="flex min-h-80 flex-col p-5">
                <div className="mb-4 font-bold">Result</div>

                <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center dark:border-white/10 dark:bg-white/[0.02]">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl dark:bg-violet-500/10">
                    ✨
                  </div>

                  <p className="font-bold">Your result will appear here</p>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Enter your text and choose {active} to get started.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setNotice(
                      input.trim()
                        ? "Your AI engine will be connected in the next development phase."
                        : "Please enter some text first."
                    )
                  }
                  className="mt-4 rounded-xl bg-violet-600 px-5 py-3.5 font-bold text-white transition hover:bg-violet-700"
                >
                  {active === "AI Detector"
                    ? "Analyze Text →"
                    : "Improve My Text →"}
                </button>

                {notice && (
                  <p className="mt-3 text-center text-xs text-violet-600">
                    {notice}
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-slate-400">
            AI processing is not connected yet. This is the first interface preview.
          </p>
        </section>

        {/* Tools */}
        <section
          id="tools"
          className="border-y border-slate-200 bg-white px-5 py-20 dark:border-white/10 dark:bg-[#0d1321]"
        >
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
                Powerful tools
              </p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Everything your writing needs.
              </h2>
              <p className="mt-4 text-slate-500 dark:text-slate-400">
                One platform. Multiple ways to write better.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {tools.map((tool) => (
                <button
                  key={tool.name}
                  onClick={() => {
                    setActive(tool.name);
                    document
                      .getElementById("workspace")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="rounded-2xl border border-slate-200 bg-[#fafaff] p-6 text-left transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-400/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-2xl dark:bg-violet-500/10">
                    {tool.icon}
                  </div>

                  <h3 className="font-extrabold">{tool.name}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {tool.description}
                  </p>

                  <p className="mt-5 text-sm font-bold text-violet-600">
                    Explore tool →
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl px-5 py-20">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
              Simple workflow
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              How it works
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["01", "Choose your tool", "Select the writing tool you need."],
              ["02", "Add your text", "Paste or type the text you want to improve."],
              ["03", "Improve your writing", "Use the results to refine your writing."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-2xl border border-slate-200 p-7 dark:border-white/10"
              >
                <p className="text-3xl font-black text-violet-600">{number}</p>
                <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="mx-auto max-w-6xl px-5 py-20"
        >
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
                Why Humanly AI
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                A smarter way to work with words.
              </h2>
              <p className="mt-5 leading-8 text-slate-500 dark:text-slate-400">
                A focused writing workspace designed to help you improve
                clarity, readability and expression.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["⚡", "Fast workflow", "Work with your text in one simple workspace."],
                ["🎨", "Writing control", "Choose a writing style that fits your needs."],
                ["🔒", "Privacy minded", "We will build secure account and data controls."],
                ["🌙", "Your preference", "Switch between light and dark appearance."],
              ].map(([icon, title, desc]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 p-5 dark:border-white/10"
                >
                  <div className="text-2xl">{icon}</div>
                  <h3 className="mt-4 font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing preview */}
        <section
          id="pricing"
          className="bg-violet-600 px-5 py-16 text-center text-white"
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-200">
            Get started
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Better writing starts with one click.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-violet-100">
            Start with our free experience. Premium plans can come later.
          </p>

          <Link
            href="/signup"
            className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 font-extrabold text-violet-700 transition hover:bg-violet-50"
          >
            Create your free account →
          </Link>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 px-5 py-8 dark:border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
            <span className="font-extrabold text-slate-900 dark:text-white">
              HUMANLY AI
            </span>
            <span>© 2026 Humanly AI. All rights reserved.</span>
            <span>Write naturally. Write confidently.</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
