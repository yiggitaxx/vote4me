import { prisma } from '../lib/db/prisma';

async function run() {
  const email = process.argv[2];
  if (!email) throw new Error('Usage: tsx scripts/promote-admin.ts <email>');
  await prisma.user.update({ where: { email }, data: { role: 'ADMIN' } });
  console.log('Promoted', email);
}

run().finally(() => prisma.$disconnect());
