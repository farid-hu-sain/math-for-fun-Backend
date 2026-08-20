import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AIService } from './ai.service';
import { JsonParser } from './parsers/json.parser';

@Module({
  imports: [
    ConfigModule,
  ],

  providers: [
    AIService,
    JsonParser,
  ],

  exports: [
    AIService,
    JsonParser,
  ],
})
export class AIModule {}