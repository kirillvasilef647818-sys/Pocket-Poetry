import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const emily = await prisma.poet.upsert({
    where: { slug: 'emily-dickinson' },
    update: {},
    create: { name: 'Emily Dickinson', slug: 'emily-dickinson', bio: 'American poet (1830–1886).' }
  });

  await prisma.poem.upsert({
    where: { slug: 'hope-is-the-thing-with-feathers' },
    update: {},
    create: {
      title: '“Hope” is the thing with feathers —',
      slug: 'hope-is-the-thing-with-feathers',
      body: '“Hope” is the thing with feathers —\nThat perches in the soul — ...',
      tags: ['hope','nature'],
      poetId: emily.id
    }
  });
}

main().finally(() => prisma.$disconnect());
