"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function LandingPage() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center gap-16 px-6 py-20 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-8">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-neutral-900 px-3 py-1 text-xs uppercase tracking-[0.35em] text-neutral-50">
            Belajar Auth
          </span>
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Mission control for your authentication lifecycle.
            </h1>
            <p className="max-w-xl text-neutral-500">
              Launch dashboards, monitor live sessions, and keep stakeholders aligned with a resilient auth platform tailored for fast-moving teams.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800"
            >
              Create account
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 transition hover:border-neutral-400"
            >
              Sign in
            </Link>
          </div>
        </div>

        <div className="flex-1" />
      </div>
    </main>
  )
}
