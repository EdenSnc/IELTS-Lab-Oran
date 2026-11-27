CREATE TABLE app_private."PreviewFeedback" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "attemptId" uuid NOT NULL,
  "reporterId" uuid NOT NULL,
  "category" text NOT NULL CHECK ("category" IN ('BUG', 'ACCURACY', 'GENERAL')),
  "description" text NOT NULL CHECK (char_length("description") BETWEEN 5 AND 1000),
  "contact" text,
  "section" app_private."Skill",
  "question" integer CHECK ("question" IS NULL OR ("section" IS NOT NULL AND "question" BETWEEN 1 AND 100)),
  "createdAt" timestamp(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "PreviewFeedback_reporterId_createdAt_idx" ON app_private."PreviewFeedback" ("reporterId", "createdAt");
CREATE INDEX "PreviewFeedback_createdAt_idx" ON app_private."PreviewFeedback" ("createdAt");
ALTER TABLE app_private."PreviewFeedback" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON app_private."PreviewFeedback" FROM anon, authenticated, PUBLIC;

ALTER TABLE app_private."Product"
  DROP CONSTRAINT "Product_priceMinor_check",
  ADD CONSTRAINT "Product_priceMinor_check" CHECK (
    "priceMinor" > 0 OR (
      code = 'academic-mock-preview' AND "priceMinor" = 0 AND NOT active
    )
  );
