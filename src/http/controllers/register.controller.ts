import { FastifyRequest, FastifyReply } from "fastify"
import { RegisterUseCase } from "@/use-cases/register.js"
import { z } from "zod";
import { prisma } from '@/lib/prisma.js';
import { PrismaUserRepository } from "@/repositories/prisma/prisma.user.repository.js";
import { UserAlreadyExistsError } from "@/use-cases/errors/user-exists-error.js";
export async function register(request: FastifyRequest, replay: FastifyReply){

  const registerSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(6),
  });

  const { name, email, password } = registerSchema.parse(request.body);

  try {
    const prismaUserRepository = new PrismaUserRepository();

    const registerUseCase = new RegisterUseCase(prismaUserRepository);
    
    await registerUseCase.handle({ name, email, password });

  } catch (error) {
    if( error instanceof UserAlreadyExistsError ){
      return replay.status(409).send({ message: error.message});
    }
    console.log("Brasil");
    throw error;
  }
  return replay.status(201).send;
}