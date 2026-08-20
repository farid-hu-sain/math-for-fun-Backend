import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";

import { CurrentUser } from "src/modules/auth/decorators/current-user.decorator";
import { JwtAuthGuard } from "src/modules/auth/guards/jwt-auth.guard";

import { GenerateTopicsDto } from "../dto/generate-topics.dto";
import { GetTutorHistoryDto } from "../dto/get-tutor-history.dto";
import { SaveTutorSessionDto } from "../dto/save-tutor-session.dto";
import { SendTutorMessageDto } from "../dto/send-tutor-message.dto";
import { StartTutorSessionDto } from "../dto/start-tutor-session.dto";
import { ValidateTopicDto } from "../dto/validate-topic.dto";
import { TopicGenerationService } from "../services/topic-generation.service";
import { TopicValidationService } from "../services/topic-validation.service";
import { TutorService } from "../services/tutor.service";

interface AuthenticatedUser {
  id: string;
  email: string;
  username: string;
}

@Controller("tutor")
@UseGuards(JwtAuthGuard)
export class TutorController {
  constructor(
    private readonly topicGenerationService: TopicGenerationService,
    private readonly topicValidationService: TopicValidationService,
    private readonly tutorService: TutorService,
  ) {}

  @Post("topics/generate")
  generateTopics(
    @Body() dto: GenerateTopicsDto,
  ) {
    return this.topicGenerationService.generateTopics(
      dto,
    );
  }

  @Post("topics/validate")
  validateTopic(
    @Body() dto: ValidateTopicDto,
  ) {
    return this.topicValidationService.validateTopic(
      dto,
    );
  }

  @Post("sessions")
  startSession(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: StartTutorSessionDto,
  ) {
    return this.tutorService.startSession(
      user.id,
      dto,
    );
  }

  @Get("sessions")
  getHistory(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: GetTutorHistoryDto,
  ) {
    return this.tutorService.getHistory(
      user.id,
      query,
    );
  }

  /*
   * Route ini wajib diletakkan sebelum:
   *
   * GET /sessions/:sessionId
   *
   * Supaya string "saved" tidak dianggap sebagai sessionId.
   */
  @Get("sessions/saved")
  getSavedSessions(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: GetTutorHistoryDto,
  ) {
    return this.tutorService.getSavedSessions(
      user.id,
      query,
    );
  }

  @Get("sessions/:sessionId")
  getSessionDetail(
    @CurrentUser() user: AuthenticatedUser,
    @Param("sessionId", ParseUUIDPipe)
    sessionId: string,
  ) {
    return this.tutorService.getSessionDetail(
      user.id,
      sessionId,
    );
  }

  @Post("sessions/:sessionId/messages")
  sendMessage(
    @CurrentUser() user: AuthenticatedUser,
    @Param("sessionId", ParseUUIDPipe)
    sessionId: string,
    @Body() dto: SendTutorMessageDto,
  ) {
    return this.tutorService.sendMessage(
      user.id,
      sessionId,
      dto,
    );
  }

  @Patch("sessions/:sessionId/save")
  updateSavedStatus(
    @CurrentUser() user: AuthenticatedUser,
    @Param("sessionId", ParseUUIDPipe)
    sessionId: string,
    @Body() dto: SaveTutorSessionDto,
  ) {
    return this.tutorService.updateSavedStatus(
      user.id,
      sessionId,
      dto,
    );
  }

  @Post("sessions/:sessionId/summary")
  createSummary(
    @CurrentUser() user: AuthenticatedUser,
    @Param("sessionId", ParseUUIDPipe)
    sessionId: string,
  ) {
    return this.tutorService.createSummary(
      user.id,
      sessionId,
    );
  }

  @Delete("sessions/:sessionId")
  deleteSession(
    @CurrentUser() user: AuthenticatedUser,
    @Param("sessionId", ParseUUIDPipe)
    sessionId: string,
  ) {
    return this.tutorService.deleteSession(
      user.id,
      sessionId,
    );
  }
}