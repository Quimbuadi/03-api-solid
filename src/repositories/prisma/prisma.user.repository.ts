import { prisma } from '@/lib/prisma.js';
import { Prisma, User } from "../../../generate/prisma/client.js";
import { UserRepository } from '../user.repository.js';


export class PrismaUserRepository implements UserRepository{
  async create(data: Prisma.UserCreateInput){
    const user = await prisma.user.create({
      data
    });
    return user;
  }

  async findByEmail(email: string){
    const user = await prisma.user.findUnique({
      where: {
        email
      }
    });
    return user;
  }
}