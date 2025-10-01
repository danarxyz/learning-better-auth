"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, Mail } from "lucide-react"

import { signUp } from "@/lib/auth-client"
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
    label: "Sign up with email",
    icon: Mail,
    iconClassName: "text-neutral-500",
  },
  {
    id: "google",
    label: "Sign up with Google",
    icon: GoogleLogo,
  },
  {
    id: "apple",
    label: "Sign up with Apple",
    icon: AppleLogo,
    iconClassName: "text-neutral-900",
  },
]

export function SignupForm() {
  const router = useRouter()
  const [mode, setMode] = React.useState<Mode>("providers")
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [feedback, setFeedback] = React.useState<FeedbackState | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setFeedback(null)

    try {
      const result = await signUp.email({
        email,
        password,
        name,
      })

      if (result.error) {
        setFeedback({
          type: "error",
          message: result.error.message ?? "We could not create your account. Please try again.",
        })
      } else {
        router.push("/")
        router.refresh()
      }
    } catch (error) {
      console.error("Signup error", error)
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
      message: `${providerName} sign-up is coming soon.`,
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
          <Label htmlFor="name" className="text-sm font-medium text-neutral-600">
            Full name
          </Label>
          <Input
            id="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            placeholder="Ada Lovelace"
            className="rounded-full"
          />
        </div>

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
          <Label htmlFor="password" className="text-sm font-medium text-neutral-600">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
            placeholder="At least 6 characters"
            className="rounded-full"
          />
        </div>

        <Button type="submit" className="w-full rounded-full" disabled={isLoading}>
          {isLoading ? "Creating your account..." : "Create account"}
        </Button>
      </form>
    </div>
  )

  return (
    <Card>
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-semibold text-neutral-900">
          {mode === "providers" ? "Create account" : "Sign up with email"}
        </CardTitle>
        <CardDescription className="text-sm text-neutral-500">
          {mode === "providers"
            ? "Choose how you'd like to join the platform."
            : "Enter your details to get started."}
        </CardDescription>
      </CardHeader>

      <CardContent>{mode === "providers" ? renderProviders() : renderEmailForm()}</CardContent>

      <CardFooter className="flex flex-col gap-3">
        <p className="text-sm text-neutral-500">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-violet-600 hover:text-violet-700">
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
