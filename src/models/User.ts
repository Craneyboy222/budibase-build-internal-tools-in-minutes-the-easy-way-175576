import prisma from '../lib/database';

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({
    where: { id },
    include: { roles: true }
  });
};

export const createUser = async (email: string, password: string, roleIds: number[]) => {
  return await prisma.user.create({
    data: {
      email,
      password,
      roles: {
        connect: roleIds.map(id => ({ id }))
      }
    }
  });
};