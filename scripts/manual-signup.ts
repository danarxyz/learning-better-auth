import "dotenv/config"

import { auth } from "@/lib/auth"

async function main() {
  const email = `seed-${Date.now()}@example.com`
  const password = "password123"
  const name = "Seed User"

  const result = await auth.api.signUpEmail({
    body: {
      email,
      password,
      name,
    },
  })

  if ("error" in result) {
    console.error("Sign up failed", result.error)
    process.exit(1)
  }

  const { user } = result
  console.log("Created user:", {
    id: user.id,
    email: user.email,
    name: user.name,
  })
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
