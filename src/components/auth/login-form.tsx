"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, Mail } from "lucide-react"

import { signIn } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import { AppleLogo, GoogleLogo } from "@/components/icons/provider-logos"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type FeedbackState = {
  type: "error" | "info"
  message: string
}

type Mode = "providers" | "email"

type ProviderButton = {
  id: "email" | "google" | "apple"
  label: string
  icon: React.ComponentType<{ className?: string }>
  iconClassName?: string
}

const providerButtons: ProviderButton[] = [
  {
    id: "email",
    label: "Login with email",
    icon: Mail,
    iconClassName: "text-neutral-500",
  },
  {
    id: "google",
    label: "Login with Google",
    icon: GoogleLogo,
  },
  {
    id: "apple",
    label: "Login with Apple",
    icon: AppleLogo,
    iconClassName: "text-neutral-900",
  },
]

export function LoginForm() {
  const router = useRouter()
  const [mode, setMode] = React.useState<Mode>("providers")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [feedback, setFeedback] = React.useState<FeedbackState | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setFeedback(null)

    try {
      const result = await signIn.email({
        email,
        password,
      })

      if (result.error) {
        setFeedback({
          type: "error",
          message: result.error.message ?? "We could not sign you in. Please try again.",
        })
      } else {
        router.push("/")
        router.refresh()
      }
    } catch (error) {
      console.error("Login error", error)
      setFeedback({
        type: "error",
        message: "Something unexpected happened. Please try again.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleProviderClick = (providerId: ProviderButton["id"]) => {
    if (providerId === "email") {
      setMode("email")
      setFeedback(null)
      return
    }

    const providerName = providerId === "google" ? "Google" : "Apple"

    setFeedback({
      type: "info",
      message: `${providerName} sign-in is coming soon.`,
    })
  }

  const renderProviders = () => (
    <div className="space-y-4 pt-1">
      {feedback && (
        <div
          className={cn(
            "rounded-xl px-4 py-3 text-sm",
            feedback.type === "error"
              ? "bg-red-50 text-red-700"
              : "bg-violet-50 text-violet-700",
          )}
        >
          {feedback.message}
        </div>
      )}

      <div className="space-y-3">
        {providerButtons.map(({ id, label, icon: Icon, iconClassName }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleProviderClick(id)}
            className="flex w-full items-center justify-between rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-900 transition hover:border-neutral-300 hover:bg-neutral-100"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center">
                <Icon className={cn("h-5 w-5", iconClassName)} />
              </span>
              {label}
            </span>
            <ChevronRight className="h-4 w-4 text-neutral-300" aria-hidden />
          </button>
        ))}
      </div>
    </div>
  )

  const renderEmailForm = () => (
    <div className="space-y-4 pt-1">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-1 w-fit text-neutral-500 hover:text-neutral-900"
        onClick={() => setMode("providers")}
      >
        <ChevronLeft className="mr-1 h-4 w-4" aria-hidden /> Back to options
      </Button>

      {feedback && (
        <div
          className={cn(
            "rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm",
            feedback.type === "error"
              ? "border-red-200 text-red-700"
              : "border-violet-200 text-violet-700",
          )}
        >
          {feedback.message}
        </div>
      )}

      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm font-medium text-neutral-600">
            Email address
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            placeholder="you@example.com"
            className="rounded-full"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-sm font-medium text-neutral-600">
              Password
            </Label>
            <button
              type="button"
              className="text-xs font-medium text-violet-600 hover:text-violet-700"
              onClick={() =>
                setFeedback({ type: "info", message: "Password reset flow belum tersedia." })
              }
            >
              Forgot password?
            </button>
          </div>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            placeholder="Enter your password"
            className="rounded-full"
          />
        </div>

        <Button type="submit" className="w-full rounded-full" disabled={isLoading}>
          {isLoading ? "Signing you in..." : "Sign in"}
        </Button>
      </form>
    </div>
  )

  return (
    <Card>
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-semibold text-neutral-900">
          {mode === "providers" ? "Sign in" : "Sign in with email"}
        </CardTitle>
        <CardDescription className="text-sm text-neutral-500">
          {mode === "providers"
            ? "Choose how you'd like to access your dashboard."
            : "Enter your credentials to continue."}
        </CardDescription>
      </CardHeader>

      <CardContent>{mode === "providers" ? renderProviders() : renderEmailForm()}</CardContent>

      <CardFooter className="flex flex-col gap-3">
        <p className="text-sm text-neutral-500">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-medium text-violet-600 hover:text-violet-700">
            Sign up
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
