import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";

import { TopicService } from "../services/topic.service";

import { CreateTopicDto } from "../dto/create-topic.dto";
import { UpdateTopicDto } from "../dto/update-topic.dto";
import { SelectTopicDto } from "../dto/Select-topic.dto";

@Controller("topics")
export class TopicController {
  constructor(
    private readonly topicService: TopicService,
  ) {}

  @Get()
  getAll() {
    return this.topicService.getAll();
  }

  @Get("grade/:id")
  getByGrade(
    @Param("id") gradeId: string,
  ) {
    return this.topicService.getByGrade(
      gradeId,
    );
  }

  @Get(":id")
  getById(
    @Param("id") id: string,
  ) {
    return this.topicService.getById(id);
  }

  @Get("generate/:gradeId")
generate(
  @Param("gradeId") gradeId: string,
) {
  return this.topicService.generateTopics(
    gradeId,
  );
}

  @Post("select")
  select(
    @Body() dto: SelectTopicDto,
  ) {
    return this.topicService.selectTopic(dto.gradeId, dto.name);
  }

  @Post()
  create(
    @Body() dto: CreateTopicDto,
  ) {
    return this.topicService.create({
      name: dto.name,
      grade: {
        connect: {
          id: dto.gradeId,
        },
      },
    });
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() dto: UpdateTopicDto,
  ) {
    return this.topicService.update(id, {
      ...(dto.name !== undefined && {
        name: dto.name,
      }),
      ...(dto.gradeId !== undefined && {
        grade: {
          connect: {
            id: dto.gradeId,
          },
        },
      }),
    });
  }

  @Delete(":id")
  delete(
    @Param("id") id: string,
  ) {
    return this.topicService.delete(id);
  }
}