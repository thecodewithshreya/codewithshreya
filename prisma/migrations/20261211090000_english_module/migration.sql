-- CreateTable
CREATE TABLE "english_exam_categories" (
    "id" TEXT NOT NULL,
    "slug" VARCHAR(40) NOT NULL,
    "name" VARCHAR(60) NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "english_exam_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "english_entries" (
    "id" TEXT NOT NULL,
    "kind" VARCHAR(20) NOT NULL,
    "headword" VARCHAR(200) NOT NULL,
    "hindi" VARCHAR(300) NOT NULL,
    "transliteration" VARCHAR(120) NOT NULL DEFAULT '',
    "definition" VARCHAR(600) NOT NULL,
    "example" VARCHAR(600) NOT NULL DEFAULT '',
    "example_hindi" VARCHAR(600) NOT NULL DEFAULT '',
    "literal" VARCHAR(300) NOT NULL DEFAULT '',
    "part_of_speech" VARCHAR(30) NOT NULL DEFAULT '',
    "difficulty" VARCHAR(10) NOT NULL DEFAULT 'medium',
    "variants" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "published" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "english_entries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "english_relations" (
    "id" TEXT NOT NULL,
    "entry_id" TEXT NOT NULL,
    "type" VARCHAR(10) NOT NULL,
    "text" VARCHAR(120) NOT NULL,

    CONSTRAINT "english_relations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "english_entry_categories" (
    "entry_id" TEXT NOT NULL,
    "category_id" TEXT NOT NULL,

    CONSTRAINT "english_entry_categories_pkey" PRIMARY KEY ("entry_id","category_id")
);

-- CreateTable
CREATE TABLE "english_questions" (
    "id" TEXT NOT NULL,
    "topic" VARCHAR(20) NOT NULL,
    "question" VARCHAR(1000) NOT NULL,
    "explanation" VARCHAR(1000) NOT NULL DEFAULT '',
    "difficulty" VARCHAR(10) NOT NULL DEFAULT 'medium',
    "entry_id" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "english_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "english_question_options" (
    "id" TEXT NOT NULL,
    "question_id" TEXT NOT NULL,
    "text" VARCHAR(300) NOT NULL,
    "is_correct" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "english_question_options_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "english_learners" (
    "id" VARCHAR(40) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_seen_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "english_learners_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "english_progress" (
    "learner_id" TEXT NOT NULL,
    "entry_id" TEXT NOT NULL,
    "seen" INTEGER NOT NULL DEFAULT 0,
    "correct" INTEGER NOT NULL DEFAULT 0,
    "wrong" INTEGER NOT NULL DEFAULT 0,
    "streak" INTEGER NOT NULL DEFAULT 0,
    "last_correct" BOOLEAN NOT NULL DEFAULT false,
    "last_seen_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "next_review_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "english_progress_pkey" PRIMARY KEY ("learner_id","entry_id")
);

-- CreateTable
CREATE TABLE "english_bookmarks" (
    "learner_id" TEXT NOT NULL,
    "entry_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "english_bookmarks_pkey" PRIMARY KEY ("learner_id","entry_id")
);

-- CreateTable
CREATE TABLE "english_attempts" (
    "id" TEXT NOT NULL,
    "learner_id" TEXT NOT NULL,
    "mode" VARCHAR(20) NOT NULL,
    "day" VARCHAR(10) NOT NULL,
    "total" INTEGER NOT NULL,
    "correct" INTEGER NOT NULL,
    "duration_seconds" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "english_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "english_attempt_answers" (
    "id" TEXT NOT NULL,
    "attempt_id" TEXT NOT NULL,
    "entry_id" TEXT,
    "question_id" TEXT,
    "type" VARCHAR(20) NOT NULL,
    "correct" BOOLEAN NOT NULL,

    CONSTRAINT "english_attempt_answers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "english_api_cache" (
    "key" VARCHAR(300) NOT NULL,
    "provider" VARCHAR(20) NOT NULL,
    "payload" JSONB NOT NULL,
    "fetched_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expires_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "english_api_cache_pkey" PRIMARY KEY ("key")
);

-- CreateIndex
CREATE UNIQUE INDEX "english_exam_categories_slug_key" ON "english_exam_categories"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "english_exam_categories_name_key" ON "english_exam_categories"("name");

-- CreateIndex
CREATE INDEX "english_entries_kind_published_difficulty_idx" ON "english_entries"("kind", "published", "difficulty");

-- CreateIndex
CREATE UNIQUE INDEX "english_entries_kind_headword_key" ON "english_entries"("kind", "headword");

-- CreateIndex
CREATE INDEX "english_relations_type_idx" ON "english_relations"("type");

-- CreateIndex
CREATE UNIQUE INDEX "english_relations_entry_id_type_text_key" ON "english_relations"("entry_id", "type", "text");

-- CreateIndex
CREATE INDEX "english_entry_categories_category_id_idx" ON "english_entry_categories"("category_id");

-- CreateIndex
CREATE INDEX "english_questions_topic_published_idx" ON "english_questions"("topic", "published");

-- CreateIndex
CREATE INDEX "english_question_options_question_id_idx" ON "english_question_options"("question_id");

-- CreateIndex
CREATE INDEX "english_progress_learner_id_next_review_at_idx" ON "english_progress"("learner_id", "next_review_at");

-- CreateIndex
CREATE INDEX "english_attempts_learner_id_day_idx" ON "english_attempts"("learner_id", "day");

-- CreateIndex
CREATE INDEX "english_attempt_answers_attempt_id_idx" ON "english_attempt_answers"("attempt_id");

-- CreateIndex
CREATE INDEX "english_attempt_answers_entry_id_idx" ON "english_attempt_answers"("entry_id");

-- CreateIndex
CREATE INDEX "english_api_cache_expires_at_idx" ON "english_api_cache"("expires_at");

-- AddForeignKey
ALTER TABLE "english_relations" ADD CONSTRAINT "english_relations_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "english_entries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_entry_categories" ADD CONSTRAINT "english_entry_categories_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "english_entries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_entry_categories" ADD CONSTRAINT "english_entry_categories_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "english_exam_categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_questions" ADD CONSTRAINT "english_questions_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "english_entries"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_question_options" ADD CONSTRAINT "english_question_options_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "english_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_progress" ADD CONSTRAINT "english_progress_learner_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "english_learners"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_progress" ADD CONSTRAINT "english_progress_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "english_entries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_bookmarks" ADD CONSTRAINT "english_bookmarks_learner_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "english_learners"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_bookmarks" ADD CONSTRAINT "english_bookmarks_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "english_entries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_attempts" ADD CONSTRAINT "english_attempts_learner_id_fkey" FOREIGN KEY ("learner_id") REFERENCES "english_learners"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_attempt_answers" ADD CONSTRAINT "english_attempt_answers_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "english_attempts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_attempt_answers" ADD CONSTRAINT "english_attempt_answers_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "english_entries"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "english_attempt_answers" ADD CONSTRAINT "english_attempt_answers_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "english_questions"("id") ON DELETE SET NULL ON UPDATE CASCADE;
