import { describe, it, expect } from 'vitest';
import { InMemoryUserRepository } from '@/repositories/in-memory/in-memory-repository.js';
import { RegisterUseCase } from './register.js';
import { AuthenticateUseCase } from './authenticate.js';
import { hash } from 'bcryptjs';
import { InvalidCredentialsError } from './errors/invalid-credentials-error.js';

describe("authenticate use case", () => {

  it("should be able to authenticate", async () => {
    const inMemoryRepository = new InMemoryUserRepository();
    const authenticateUseCase = new AuthenticateUseCase(inMemoryRepository);

    inMemoryRepository.create({
      name: "Quimbuadi",
      email: "quimbuadi@gmail.com",
      password_hash: await hash('123456', 6),
    })

    const { user } = await authenticateUseCase.handle({
      email: "quimbuadi@gmail.com",
      password: "12345000"
    });
    expect(user.id).toEqual(expect.any(String));

  });

  it("should not be able to authenticate with wrong email", async () => {
    const inMemoryRepository = new InMemoryUserRepository();
    const sut = new AuthenticateUseCase(inMemoryRepository);

    await expect(() => sut.handle({
      email: "rico@gmail.com",
      password: "123456"
    })).rejects.toBeInstanceOf(InvalidCredentialsError)


  })

})