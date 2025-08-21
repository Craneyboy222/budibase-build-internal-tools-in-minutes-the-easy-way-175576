import { prisma } from '../src/lib/database';

export async function seedProjects() {
  await prisma.project.createMany({
    data: [
      { name: 'Project Alpha', description: 'First project' },
      { name: 'Project Beta', description: 'Second project' }
    ]
  });
}