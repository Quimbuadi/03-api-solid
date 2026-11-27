import { test, expect, describe, it } from "vitest"
import { RegisterUseCase } from '@/use-cases/register.js';
import { compare } from 'bcryptjs';
import { InMemoryUserRepository } from "@/repositories/in-memory/in-memory-repository.js";
import { UserAlreadyExistsError } from "@/use-cases/errors/user-exists-error.js";




describe("register use case", () => {
  it("Should hash user password upon registration", async () => {
    const inMemoryUserRepository = new InMemoryUserRepository();
    const registerUseCase = new RegisterUseCase(inMemoryUserRepository);

    const { user } = await registerUseCase.handle({
      name: "Quimbuadi",
      email: "quimbuadirich@example.com",
      password: "123456"
    });

    console.log(user.password_hash);

  expect(await compare('123456', user.password_hash)).toBe(true);

  });


  it("should not be able to register user with the same email twice", async () => {
    const inMemoryRepo = new InMemoryUserRepository();
    const userRegisterUseCase = new RegisterUseCase(inMemoryRepo);

    const email = 'emailteste@example.com';
    
    await userRegisterUseCase.handle({
      name: "Jaime",
      email,
      password: "123456"
    });

    await expect(() => userRegisterUseCase.handle({
        name: "Josue Armindo",
        email,
        password: "12345luanda"
      })
    ).rejects.toBeInstanceOf(UserAlreadyExistsError);
  });

  it("should be able to register user", async () => {
    const inMemory = new InMemoryUserRepository();
    const userRegister = new RegisterUseCase(inMemory);

    const { user } = await userRegister.handle({
      name: "Quimbuadi",
      email: "quimbu@gmail.com",
      password: "123456"
    });

    expect(user.id).toEqual(expect.any(String));
  })
})