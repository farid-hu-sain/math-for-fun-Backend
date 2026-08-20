import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { UserController } from "./controllers/user.controller";
import { UserService } from "./services/user.service";
import { UserRepository } from "./repository/user.repository";

@Module({
  controllers: [UserController],
  providers: [
    PrismaService,
    UserRepository,
    UserService,
  ],
  exports: [
    UserService,
    UserRepository,
  ],
})
export class UserModule {}