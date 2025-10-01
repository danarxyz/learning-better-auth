import { cookies } from "next/headers"

import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { LandingPage } from "@/components/landing/landing-page"

export const dynamic = "force-dynamic"

const SESSION_COOKIE_NAME = "better-auth.session_token"

export default async function Home() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)

  if (!sessionCookie) {
    return <LandingPage />
  }

  return <DashboardPage />
}
