import { LoginForm } from "@/components/auth/login-form"
import { Activity, ShieldCheck, Users } from "lucide-react"

const trustedBrands = ["Orbital", "Nimbus", "Velocity", "Astera"]

const highlights = [
  {
    title: "Realtime monitoring",
    description: "Watch sign-ins and session anomalies as they unfold.",
    icon: Activity,
  },
  {
    title: "Hardening policies",
    description: "Apply guardrails that keep high-risk flows locked down.",
    icon: ShieldCheck,
  },
  {
    title: "Team alignment",
    description: "Share live status with product, security, and support.",
    icon: Users,
  },
] as const

export default function LoginPage() {
  return (
    <div className="grid min-h-screen gap-12 bg-neutral-50 px-6 py-16 lg:grid-cols-[1fr_1fr] lg:px-16">
      <div className="hidden flex-col justify-center lg:flex">
        <div className="space-y-7">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-xs uppercase tracking-[0.35em] text-neutral-400">
            Belajar Auth
          </span>

          <div className="space-y-4">
            <h1 className="text-4xl font-semibold text-neutral-900 sm:text-5xl">
              Command center for your authentication lifecycle.
            </h1>
            <p className="max-w-xl text-neutral-500">
              Sign in to unlock dashboards that surface session health, member signals, and security posture without leaving your workflow.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.28em] text-neutral-400">
              Trusted by teams at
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
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
