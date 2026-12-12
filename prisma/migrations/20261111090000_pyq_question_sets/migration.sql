-- CreateTable
CREATE TABLE "dynamic_pyq_question_sets" (
    "id" TEXT NOT NULL,
    "chapter" VARCHAR(120) NOT NULL,
    "questions" INTEGER NOT NULL DEFAULT 0,
    "items" JSONB NOT NULL DEFAULT '[]',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "dynamic_pyq_question_sets_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "dynamic_pyq_question_sets_chapter_idx" ON "dynamic_pyq_question_sets"("chapter");

-- CreateIndex
CREATE INDEX "dynamic_pyq_question_sets_created_at_idx" ON "dynamic_pyq_question_sets"("created_at" DESC);
