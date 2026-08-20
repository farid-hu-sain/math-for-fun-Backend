import {
  Module,
} from "@nestjs/common";

import {
  PrismaModule,
} from "src/database/prisma/prisma.module";

import {
  ProfileController,
} from "./controllers/profile.controller";

import {
  ProfileService,
} from "./services/profile.service";

import {
  ProfileRepository,
} from "./repository/profile.repository";

@Module({
  imports: [
    PrismaModule,
  ],

  controllers: [
    ProfileController,
  ],

  providers: [
    ProfileRepository,
    ProfileService,
  ],

  exports: [
    ProfileService,
    ProfileRepository,
  ],
})
export class ProfileModule {}