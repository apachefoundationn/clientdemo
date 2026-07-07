import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: '123', // In a real app, this should be hashed
      name: 'Super Admin',
      role: 'SUPER_ADMIN',
    },
  })
  console.log({ superAdmin })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
