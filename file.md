# Struktur Folder - math-for-fun-backend

```
math-for-fun-backend/
├── .env
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── file.md
├── nest-cli.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── prisma.config.ts
├── README.md
├── test.ts
├── tsconfig.build.json
├── tsconfig.json
│
├── src/
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   ├── main.ts
│   │
│   ├── ai/
│   │   ├── ai-response.type.ts
│   │   ├── ai.controller.ts
│   │   ├── ai.module.ts
│   │   ├── ai.service.ts
│   │   ├── dto/
│   │   ├── parsers/
│   │   │   └── json.parser.ts
│   │   ├── prompt/
│   │   │   ├── analytics.prompt.ts
│   │   │   ├── generate-question.prompt.ts
│   │   │   └── review.prompt.ts
│   │   └── providers/
│   │       ├── gemini.provider.ts
│   │       └── openai.provider.ts
│   │
│   ├── common/
│   │   ├── constants/
│   │   ├── decorators/
│   │   ├── dto/
│   │   ├── enums/
│   │   ├── exceptions/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── interfaces/
│   │   ├── pipes/
│   │   └── utils/
│   │
│   ├── config/
│   │
│   ├── database/
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   └── seed/
│   │
│   ├── generated/
│   │   ├── client.d.ts
│   │   ├── client.js
│   │   ├── default.d.ts
│   │   ├── default.js
│   │   ├── edge.d.ts
│   │   ├── edge.js
│   │   ├── index-browser.js
│   │   ├── index.d.ts
│   │   ├── index.js
│   │   ├── package.json
│   │   ├── query_compiler_fast_bg.js
│   │   ├── query_compiler_fast_bg.wasm
│   │   ├── query_compiler_fast_bg.wasm-base64.js
│   │   ├── schema.prisma
│   │   ├── wasm-edge-light-loader.mjs
│   │   ├── wasm-worker-loader.mjs
│   │   └── runtime/
│   │       ├── client.d.ts
│   │       ├── client.js
│   │       ├── index-browser.d.ts
│   │       ├── index-browser.js
│   │       └── wasm-compiler-edge.js
│   │
│   ├── modules/
│   │   ├── ai-review/
│   │   │   ├── review.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── aiReview.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── generate-review.dto.ts
│   │   │   │   ├── regenerate-review.dto.ts
│   │   │   │   └── save-review.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── aiReview.repository.ts
│   │   │   ├── services/
│   │   │   │   └── aiReview.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── analytics/
│   │   │   ├── analytics.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── analytics.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── recommendation.dto.ts
│   │   │   │   └── update-mastery.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── analytics.repository.ts
│   │   │   ├── services/
│   │   │   │   └── analytics.service.ts
│   │   │   └── strategies/
│   │   │       └── services/
│   │   │
│   │   ├── auth/
│   │   │   ├── auth.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── auth.controller.ts
│   │   │   ├── decorators/
│   │   │   │   └── current-user.decorator.ts
│   │   │   ├── dto/
│   │   │   │   ├── google-login.dto.ts
│   │   │   │   ├── login.dto.ts
│   │   │   │   ├── refresh-token.dto.ts
│   │   │   │   └── register.dto.ts
│   │   │   ├── guards/
│   │   │   │   └── jwt-auth.guard.ts
│   │   │   ├── interfaces/
│   │   │   │   └── jwt-payload.interface.ts
│   │   │   ├── repository/
│   │   │   │   └── auth.repository.ts
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── google-verifier.ts
│   │   │   └── strategies/
│   │   │       └── jwt.strategy.ts
│   │   │
│   │   ├── educationLevel/
│   │   │   ├── educationLevel.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── educationLevel.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-education-level.dto.ts
│   │   │   │   └── update-education-level.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── educationlevel.repository.ts
│   │   │   ├── services/
│   │   │   │   └── educationLevel.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── favorite/
│   │   │   ├── favorite.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── favorite.controller.ts
│   │   │   ├── dto/
│   │   │   │   └── add-favorite.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── favorite.repository.ts
│   │   │   ├── services/
│   │   │   │   └── favorite.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── grade/
│   │   │   ├── grade.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── grade.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-grade.dto.ts
│   │   │   │   └── update-grade.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── grade.repository.ts
│   │   │   ├── services/
│   │   │   │   └── grade.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── profile/
│   │   │   ├── profile.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── profile.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── reset-statistics.dto.ts
│   │   │   │   ├── update-favorite-grade.dto.ts
│   │   │   │   └── update-statistics.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── profile.repository.ts
│   │   │   ├── services/
│   │   │   │   └── profile.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── question/
│   │   │   ├── question.module.ts
│   │   │   ├── question.types.ts
│   │   │   ├── ai/
│   │   │   │   ├── question.parser.ts
│   │   │   │   ├── question.prompt.ts
│   │   │   │   └── question.validator.ts
│   │   │   ├── constants/
│   │   │   │   └── difficulty.context.ts
│   │   │   ├── controllers/
│   │   │   │   └── question.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-question.dto.ts
│   │   │   │   ├── generate-question.dto.ts
│   │   │   │   ├── question-filter.dto.ts
│   │   │   │   ├── random-question.dto.ts
│   │   │   │   └── update-question.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── question.repository.ts
│   │   │   ├── services/
│   │   │   │   └── question.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── questionOption/
│   │   │   ├── questionOption.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── questOption.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-many-question-option.dto.ts
│   │   │   │   ├── create-question-option.dto.ts
│   │   │   │   └── update-question-option.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── questionOption.repository.ts
│   │   │   ├── services/
│   │   │   │   └── question.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── quizQuestion/
│   │   │   ├── quizQuestion.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── quizQuestion.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── add-many-question.dto.ts
│   │   │   │   └── add-question.dto.ts
│   │   │   ├── entities/
│   │   │   │   └── quiz.entity.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── quizQuestion.repository.ts
│   │   │   ├── services/
│   │   │   │   └── quizQuestion.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── quizSession/
│   │   │   ├── quizSession.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── quizSession.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── finish-quiz.dto.ts
│   │   │   │   ├── generate-quiz.dto.ts
│   │   │   │   ├── quiz-history.dto.ts
│   │   │   │   ├── start-quiz.dto.ts
│   │   │   │   └── submit-answer.dto.ts
│   │   │   ├── entities/
│   │   │   │   └── quiz.entity.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── quizSession.repository.ts
│   │   │   ├── services/
│   │   │   │   └── quizSession.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── result/
│   │   │   ├── result.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── result.controller.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── result.repository.ts
│   │   │   ├── services/
│   │   │   │   └── result.service.ts
│   │   │   ├── strategies/
│   │   │   └── utils/
│   │   │       └── result-calculator.ts
│   │   │
│   │   ├── topic/
│   │   │   ├── topic.module.ts
│   │   │   ├── ai/
│   │   │   │   ├── topic.parser.ts
│   │   │   │   ├── topic.prompt.ts
│   │   │   │   └── topic.validator.ts
│   │   │   ├── constants/
│   │   │   │   └── curriculum.context.ts
│   │   │   ├── controllers/
│   │   │   │   └── topic.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-topic.dto.ts
│   │   │   │   └── update-topic.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── topic.repository.ts
│   │   │   ├── services/
│   │   │   │   └── topic.service.ts
│   │   │   └── strategies/
│   │   │
│   │   ├── user/
│   │   │   ├── user.module.ts
│   │   │   ├── controllers/
│   │   │   │   └── user.controller.ts
│   │   │   ├── dto/
│   │   │   │   ├── change-password.dto.ts
│   │   │   │   ├── delete-account.dto.ts
│   │   │   │   ├── update-avatar.sto.ts
│   │   │   │   └── update-profile.dto.ts
│   │   │   ├── guards/
│   │   │   ├── repository/
│   │   │   │   └── user.repository.ts
│   │   │   ├── services/
│   │   │   │   └── user.service.ts
│   │   │   └── strategies/
│   │   │
│   │   └── userAnswer/
│   │       ├── userAnswer.module.ts
│   │       ├── controllers/
│   │       │   └── userAnswer.controller.ts
│   │       ├── dto/
│   │       │   ├── create-user-answer.dto.ts
│   │       │   └── update-user-answer.dto.ts
│   │       ├── guards/
│   │       ├── repository/
│   │       │   └── userAnswer.repository.ts
│   │       ├── services/
│   │       │   └── userAnswer.service.ts
│   │       └── strategies/
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── seeder.ts
│   │   ├── enums/
│   │   │   └── enums.prisma
│   │   ├── migrations/
│   │   │   ├── migration_lock.toml
│   │   │   └── 20260705021348/
│   │   │       └── migration.sql
│   │   ├── schema/
│   │   │   ├── aiReview.prisma
│   │   │   ├── analytics.prisma
│   │   │   ├── educationLevel.prisma
│   │   │   ├── favorite.prisma
│   │   │   ├── grade.prisma
│   │   │   ├── profile.prisma
│   │   │   ├── question.prisma
│   │   │   ├── questionOption.prisma
│   │   │   ├── quizQuestion.prisma
│   │   │   ├── quizSession.prisma
│   │   │   ├── result.prisma
│   │   │   ├── topic.prisma
│   │   │   ├── user.prisma
│   │   │   └── userAnswer.prisma
│   │   └── seed/
│   │       ├── education-level.seed.ts
│   │       ├── grade.seed.ts
│   │       └── question.seed.ts
│   │
│   └── utils/
│       ├── async.handler.ts
│       └── response.ts
│
└── test/
    ├── app.e2e-spec.ts
    └── jest-e2e.json
```

## Deskripsi Struktur

### Root Level
- **`.env`** - Environment variables
- **`.gitignore`** - Git ignore configuration
- **`.prettierrc`** - Prettier configuration
- **`eslint.config.mjs`** - ESLint configuration
- **`file.md`** - Dokumentasi struktur folder
- **`nest-cli.json`** - NestJS CLI configuration
- **`package.json` / `pnpm-lock.yaml`** - Dependencies management
- **`pnpm-workspace.yaml`** - pnpm workspace configuration
- **`prisma.config.ts`** - Prisma configuration
- **`test.ts`** - Test configuration
- **`tsconfig.json` / `tsconfig.build.json`** - TypeScript configuration

### src/
#### ai/
Modul AI untuk integrasi dengan LLM providers (OpenAI, Gemini).
- **providers/** - Implementasi AI providers
- **prompt/** - Template prompt untuk berbagai operasi
- **parsers/** - Parser untuk response AI
- **dto/** - DTOs untuk AI endpoints

#### common/
Kode bersama yang digunakan di seluruh aplikasi.
- **constants/** - Konstanta global
- **decorators/** - Custom decorators
- **dto/** - Data Transfer Objects
- **enums/** - Enumeration
- **exceptions/** - Custom exceptions
- **filters/** - Exception filters
- **guards/** - Route guards
- **interceptors/** - Interceptors
- **interfaces/** - Interfaces
- **pipes/** - Validation pipes
- **utils/** - Utility functions

#### config/
Konfigurasi aplikasi.

#### database/
Konfigurasi database dan seeding.
- **prisma/** - Prisma service dan module

#### generated/
Auto-generated Prisma client (client, edge, WASM runtime).

#### modules/
Feature modules yang mengikuti prinsip Domain-Driven Design.

**Modules:**
1. **ai-review** - AI-powered review untuk jawaban pengguna
2. **analytics** - Analytics dan tracking performa
3. **auth** - Authentication (JWT, Google OAuth)
4. **educationLevel** - Manajemen tingkat pendidikan
5. **favorite** - Manajemen favorit topik
6. **grade** - Manajemen grade/kelas
7. **profile** - Manajemen profil pengguna
8. **question** - Manajemen soal matematika
9. **questionOption** - Manajemen pilihan jawaban
10. **quizQuestion** - Relasi quiz dan question
11. **quizSession** - Session quiz aktif
12. **result** - Hasil quiz
13. **topic** - Manajemen topik pembelajaran
14. **user** - Manajemen pengguna
15. **userAnswer** - Jawaban dari pengguna

Setiap module mengikuti struktur:
- **controllers/** - HTTP controllers
- **services/** - Business logic
- **dto/** - Data transfer objects
- **repository/** - Data access layer
- **guards/** - Route guards
- **strategies/** - Strategy pattern implementations

#### prisma/
Database schema dan migrasi.
- **schema.prisma** - Main schema file
- **schema/** - Modular schema files per entity
- **migrations/** - Database migrations
- **seed/** - Seed data untuk inisialisasi
- **enums/** - Prisma enums
- **seeder.ts** - Seeder entry point

#### utils/
Utility functions global.
- **async.handler.ts** - Async handler untuk error handling
- **response.ts** - Standardized response format

### test/
File untuk testing.
- **app.e2e-spec.ts** - End-to-end tests
- **jest-e2e.json** - Jest E2E configuration
