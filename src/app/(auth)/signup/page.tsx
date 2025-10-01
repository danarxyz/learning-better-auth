import { SignupForm } from "@/components/auth/signup-form"
import { Globe, Lock, Rocket } from "lucide-react"

const trustedBrands = ["Atlas", "Helios", "Signal", "Neutrino"]

const highlights = [
  {
    title: "Global scale",
    description: "Provision workspaces in minutes and expand as your crew grows.",
    icon: Globe,
  },
  {
    title: "Secure by default",
    description: "Ship with best-practice controls and audit-ready trails.",
    icon: Lock,
  },
  {
    title: "Faster launches",
    description: "Automate onboarding and keep product teams shipping.",
    icon: Rocket,
  },
] as const

export default function SignupPage() {
  return (
    <div className="grid min-h-screen gap-12 bg-neutral-50 px-6 py-16 lg:grid-cols-[1fr_1fr] lg:px-16">
      <div className="hidden flex-col justify-center lg:flex">
        <div className="space-y-7">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-xs uppercase tracking-[0.35em] text-neutral-400">
            Early Access
          </span>

          <div className="space-y-4">
            <h1 className="text-4xl font-semibold text-neutral-900 sm:text-5xl">
              Start shaping the next wave of authentication ops.
            </h1>
            <p className="max-w-xl text-neutral-500">
              Create an account to streamline member onboarding, maintain resilient sessions, and keep stakeholders aligned with a single control plane.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.28em] text-neutral-400">
              Backed by teams from
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-400">
              {trustedBrands.map((brand) => (
                <span key={brand} className="font-medium text-neutral-400">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-10 space-y-4">
          {highlights.map((highlight) => {
            const Icon = highlight.icon
            return (
              <li key={highlight.title} className="flex items-start gap-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-violet-500">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-neutral-900">{highlight.title}</p>
                  <p className="text-sm text-neutral-500">{highlight.description}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="flex items-center justify-center">
        <div className="w-full max-w-md">
          <SignupForm />
        </div>
      </div>
    </div>
  )
}
