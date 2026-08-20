import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";



import {
  TutorMessageRole,
  TutorValidationAction,
} from "src/generated";

import { GetTutorHistoryDto } from "../dto/get-tutor-history.dto";
import { SaveTutorSessionDto } from "../dto/save-tutor-session.dto";
import { SendTutorMessageDto } from "../dto/send-tutor-message.dto";
import { StartTutorSessionDto } from "../dto/start-tutor-session.dto";

import { TopicValidationService } from "./topic-validation.service";
import { TutorRepository } from "../repository/aiTutor.repository";
import { AIService } from "src/ai/ai.service";
import { buildInitialTutorPrompt, buildTutorReplyPrompt } from "../ai/prompts/tutor.prompt";

@Injectable()
export class TutorService {
  private readonly conversationLimit = 20;

  constructor(
    private readonly tutorRepository: TutorRepository,
    private readonly topicValidationService:
      TopicValidationService,
    private readonly aiService: AIService,
  ) {}

  async startSession(
    userId: string,
    dto: StartTutorSessionDto,
  ) {
    const resolved =
      await this.topicValidationService.validateResolvedTopic({
        educationLevelId:
          dto.educationLevelId,
        gradeId: dto.gradeId,
        topicId: dto.topicId,
        customTopic: dto.customTopic,
      });

    const validation = resolved.validation;

    if (
      validation.action ===
      TutorValidationAction.ASK_CLARIFICATION
    ) {
      throw new BadRequestException({
        message:
          validation.message ||
          "Topic perlu diperjelas sebelum tutor dimulai.",
        clarificationQuestion:
          validation.clarificationQuestion,
        validation,
      });
    }

    if (!validation.isMathematics) {
      throw new BadRequestException({
        message:
          "AI Tutor saat ini hanya mendukung materi matematika.",
        validation,
      });
    }

    const grade =
      await this.tutorRepository.findGradeForEducationLevel(
        dto.educationLevelId,
        dto.gradeId,
      );

    if (!grade) {
      throw new NotFoundException(
        "Grade tidak ditemukan pada education level yang dipilih.",
      );
    }

    const useFoundationPath =
      validation.action ===
      TutorValidationAction.OFFER_FOUNDATION_PATH;

    const initialPrompt =
      buildInitialTutorPrompt({
        educationLevel:
          grade.educationLevel.name,
        grade: grade.name,
        topic: validation.normalizedTopic,
        learningGoal: dto.learningGoal,
        understandingLevel:
          dto.understandingLevel,
        prerequisites:
          validation.prerequisites,
        useFoundationPath,
      });

    const initialExplanation =
      await this.aiService.generate(
        initialPrompt,
      );

    const cleanedExplanation =
      this.cleanAiText(
        initialExplanation,
      );

    if (!cleanedExplanation) {
      throw new BadRequestException(
        "AI tidak menghasilkan penjelasan materi.",
      );
    }

    const title = this.createSessionTitle(
      validation.normalizedTopic,
      useFoundationPath,
    );

    return this.tutorRepository
      .createTutorSessionWithInitialMessage(
        {
          userId,
          educationLevelId:
            dto.educationLevelId,
          gradeId: dto.gradeId,
          tutorTopicId:
            resolved.tutorTopicId,
          customTopic:
            resolved.customTopic,
          normalizedTopic:
            validation.normalizedTopic,
          title,
          learningGoal:
            dto.learningGoal,
          understandingLevel:
            dto.understandingLevel,
          levelMatch:
            validation.levelMatch,
          validationAction:
            validation.action,
          validationMessage:
            validation.message,
          recommendedLevel:
            validation.recommendedLevel,
          recommendedGrade:
            validation.recommendedGrade,
          prerequisites:
            validation.prerequisites,
        },
        cleanedExplanation,
      );
  }

  async sendMessage(
    userId: string,
    sessionId: string,
    dto: SendTutorMessageDto,
  ) {
    const session =
      await this.tutorRepository.findSessionByUserAndId(
        userId,
        sessionId,
      );

    if (!session) {
      throw new NotFoundException(
        "Tutor session tidak ditemukan.",
      );
    }

    const userMessage = dto.message.trim();

    if (!userMessage) {
      throw new BadRequestException(
        "Pesan tidak boleh kosong.",
      );
    }

    const recentMessages =
      await this.tutorRepository.findRecentMessages(
        sessionId,
        this.conversationLimit,
      );

    // Repository mengurutkan DESC agar query efisien.
    // Prompt membutuhkan urutan percakapan lama ke baru.
    const chronologicalMessages = [
      ...recentMessages,
    ].reverse();

    const prompt = buildTutorReplyPrompt({
      educationLevel:
        session.educationLevel.name,
      grade: session.grade.name,
      topic: session.normalizedTopic,
      learningGoal:
        session.learningGoal,
      understandingLevel:
        session.understandingLevel,
      conversation:
        chronologicalMessages.map(
          (message) => ({
            role: message.role,
            content: message.content,
          }),
        ),
      userMessage,
    });

    const rawAssistantReply =
      await this.aiService.generate(prompt);

    const assistantReply =
      this.cleanAiText(
        rawAssistantReply,
      );

    if (!assistantReply) {
      throw new BadRequestException(
        "AI tidak menghasilkan jawaban.",
      );
    }

    return this.tutorRepository
      .createUserAndAssistantMessages(
        sessionId,
        userMessage,
        assistantReply,
      );
  }

  async getHistory(
    userId: string,
    query: GetTutorHistoryDto,
  ) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const result =
      await this.tutorRepository.findSessionsByUser(
        userId,
        page,
        limit,
      );

    return {
      page,
      limit,
      total: result.total,
      totalPages: Math.ceil(
        result.total / limit,
      ),
      data: result.data.map(
        (session) => ({
          id: session.id,
          title: session.title,
          normalizedTopic:
            session.normalizedTopic,
          educationLevel:
            session.educationLevel,
          grade: session.grade,
          isSaved: session.isSaved,
          messageCount:
            session._count.messages,
          createdAt:
            session.createdAt,
          updatedAt:
            session.updatedAt,
        }),
      ),
    };
  }

  async getSavedSessions(
    userId: string,
    query: GetTutorHistoryDto,
  ) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const result =
      await this.tutorRepository.findSavedSessionsByUser(
        userId,
        page,
        limit,
      );

    return {
      page,
      limit,
      total: result.total,
      totalPages: Math.ceil(
        result.total / limit,
      ),
      data: result.data.map(
        (session) => ({
          id: session.id,
          title: session.title,
          normalizedTopic:
            session.normalizedTopic,
          educationLevel:
            session.educationLevel,
          grade: session.grade,
          isSaved: session.isSaved,
          messageCount:
            session._count.messages,
          createdAt:
            session.createdAt,
          updatedAt:
            session.updatedAt,
        }),
      ),
    };
  }

  async getSessionDetail(
    userId: string,
    sessionId: string,
  ) {
    const session =
      await this.tutorRepository.findSessionByUserAndId(
        userId,
        sessionId,
      );

    if (!session) {
      throw new NotFoundException(
        "Tutor session tidak ditemukan.",
      );
    }

    return {
      ...session,
      prerequisites:
        this.parsePrerequisites(
          session.prerequisites,
        ),
    };
  }

  async updateSavedStatus(
    userId: string,
    sessionId: string,
    dto: SaveTutorSessionDto,
  ) {
    const session =
      await this.tutorRepository.findSessionByUserAndId(
        userId,
        sessionId,
      );

    if (!session) {
      throw new NotFoundException(
        "Tutor session tidak ditemukan.",
      );
    }

    return this.tutorRepository.updateSessionSavedStatus(
      userId,
      sessionId,
      dto.isSaved,
    );
  }

  async deleteSession(
    userId: string,
    sessionId: string,
  ) {
    const session =
      await this.tutorRepository.findSessionByUserAndId(
        userId,
        sessionId,
      );

    if (!session) {
      throw new NotFoundException(
        "Tutor session tidak ditemukan.",
      );
    }

    await this.tutorRepository.deleteSession(
      userId,
      sessionId,
    );

    return {
      message:
        "Tutor session berhasil dihapus.",
      sessionId,
    };
  }

  async createSummary(
    userId: string,
    sessionId: string,
  ) {
    const session =
      await this.tutorRepository.findSessionByUserAndId(
        userId,
        sessionId,
      );

    if (!session) {
      throw new NotFoundException(
        "Tutor session tidak ditemukan.",
      );
    }

    if (session.messages.length === 0) {
      throw new BadRequestException(
        "Session belum memiliki percakapan.",
      );
    }

    const conversation =
      session.messages
        .map((message) => {
          const role =
            message.role ===
            TutorMessageRole.USER
              ? "USER"
              : "TUTOR";

          return `${role}: ${message.content}`;
        })
        .join("\n\n");

    const prompt = `
Buat ringkasan pembelajaran berdasarkan percakapan berikut.

Topik: ${session.normalizedTopic}
Jenjang: ${session.educationLevel.name}
Kelas: ${session.grade.name}

Percakapan:
${conversation}

Buat ringkasan dalam bahasa Indonesia dengan struktur:

## Konsep yang Dipelajari
## Poin Penting
## Kesalahan atau Kesulitan User
## Saran Materi Berikutnya

Jangan mengarang informasi di luar percakapan.
Jangan menggunakan JSON.
`.trim();

    const rawSummary =
      await this.aiService.generate(prompt);

    const summary =
      this.cleanAiText(rawSummary);

    if (!summary) {
      throw new BadRequestException(
        "AI tidak menghasilkan ringkasan.",
      );
    }

    return this.tutorRepository.updateSessionSummary(
      userId,
      sessionId,
      summary,
    );
  }

  private createSessionTitle(
    normalizedTopic: string,
    useFoundationPath: boolean,
  ): string {
    const baseTitle =
      normalizedTopic.trim();

    if (useFoundationPath) {
      return `${baseTitle} dari Dasar`;
    }

    return baseTitle;
  }

  private cleanAiText(
    value: string,
  ): string {
    if (typeof value !== "string") {
      return "";
    }

    return value.trim();
  }

  private parsePrerequisites(
    value: unknown,
  ): string[] {
    if (!Array.isArray(value)) {
      return [];
    }

    return value.filter(
      (item): item is string =>
        typeof item === "string",
    );
  }
}