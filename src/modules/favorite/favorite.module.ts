import { Module } from "@nestjs/common";

import { FavoriteController } from "./controllers/favorite.controller";
import { FavoriteRepository } from "./repository/favorite.repository";
import { FavoriteService } from "./services/favorite.service";

@Module({
  controllers: [
    FavoriteController,
  ],
  providers: [
    FavoriteService,
    FavoriteRepository,
  ],
  exports: [
    FavoriteService,
  ],
})
export class FavoriteModule {}