import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";

import { ResultService } from "../services/result.service";



@Controller("results")
export class ResultController {
  constructor(
    private readonly resultService: ResultService,
  ) {}

  @Get("user/:userId")
  getUserResults(
    @Param("userId") userId: string,
  ) {
    return this.resultService.getUserResults(
      userId,
    );
  }

  @Get("quiz/:quizId")
  getQuizResult(
    @Param("quizId") quizId: string,
  ) {
    return this.resultService.getQuizResult(
      quizId,
    );
  }

  
 
}