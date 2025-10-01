import "dotenv/config"

import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  const users = await prisma.user.findMany({
    select: { id: true, email: true, emailVerified: true, createdAt: true },
  })
  console.table(users)
}

main().finally(async () => {
  await prisma.$disconnect()
})
