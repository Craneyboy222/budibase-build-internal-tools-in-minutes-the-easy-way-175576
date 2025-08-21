import { prisma } from '../src/lib/database';

export async function seedTemplates() {
  await prisma.template.createMany({
    data: [
      { name: 'Template 1', project_id: 1 },
      { name: 'Template 2', project_id: 2 }
    ]
  });
}