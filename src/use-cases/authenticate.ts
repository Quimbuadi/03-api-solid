import { UserRepository } from "@/repositories/user.repository.js";
import { InvalidCredentialsError } from "./errors/invalid-credentials-error.js";
import { compare } from "bcryptjs";
import { User } from "../../generate/prisma/client.js";

interface AuthenticateUseCaseRequest{
  email: string,
  password: string,
}

interface AuthenticateUseCaseResponse{
  user: User
}

export class AuthenticateUseCase{
  constructor(private userRespository: UserRepository){}

  async handle ({ email, password }: AuthenticateUseCaseRequest): Promise<AuthenticateUseCaseResponse>{
    
    const user = await this.userRespository.findByEmail(email);

    if(!user){
      throw new InvalidCredentialsError();
    }

    const doesPasswordMatches = compare(password, user.password_hash);

    if(!doesPasswordMatches){
      throw new InvalidCredentialsError();
    }

    return {
      user,
    }
  }
}