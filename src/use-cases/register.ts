import { prisma } from "@/lib/prisma.js";
import { Prisma, User } from "../../generate/prisma/client.js";
import { PrismaUserRepository } from '@/repositories/prisma/prisma.user.repository.js';
import { hash } from 'bcrypt';
import { UserRepository } from '@/repositories/user.repository.js';
import { UserAlreadyExistsError } from "./errors/user-exists-error.js";

interface PrismaUserTypes{
  name: string,
  email: string,
  password: string,
}

interface RegisterUseCaseResponse{
  user: User
}
export interface UserTypeResponse{
  user: User
}

export class RegisterUseCase{

  constructor(private userRespository: UserRepository){}

  async handle({
    name,
    email,
    password,
  }: PrismaUserTypes): Promise<RegisterUseCaseResponse>{


  const userWithSameEmail = await this.userRespository.findByEmail(email);

  if(userWithSameEmail){
    throw new UserAlreadyExistsError();
  }

  const password_hash = await hash(password, 6);

  const user = await this.userRespository.create({name, email, password_hash});

  return {
    user
  }

}

}
