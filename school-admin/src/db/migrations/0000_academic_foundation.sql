CREATE TYPE "public"."academic_session_status" AS ENUM ('planned', 'active', 'archived');
CREATE TYPE "public"."enrollment_status" AS ENUM ('active', 'completed', 'transferred', 'withdrawn');

CREATE TABLE "academic_sessions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" varchar(9) NOT NULL,
  "start_date" date NOT NULL,
  "end_date" date NOT NULL,
  "status" "academic_session_status" DEFAULT 'planned' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "academic_sessions_date_range_check" CHECK ("end_date" > "start_date")
);
CREATE UNIQUE INDEX "academic_sessions_name_uidx" ON "academic_sessions" ("name");
CREATE UNIQUE INDEX "academic_sessions_one_active_uidx" ON "academic_sessions" ("status") WHERE "status" = 'active';

CREATE TABLE "classes" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" varchar(50) NOT NULL,
  "sort_order" integer NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "classes_sort_order_positive_check" CHECK ("sort_order" > 0)
);
CREATE UNIQUE INDEX "classes_name_uidx" ON "classes" ("name");
CREATE UNIQUE INDEX "classes_sort_order_uidx" ON "classes" ("sort_order");

CREATE TABLE "sections" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "class_id" uuid NOT NULL REFERENCES "classes"("id") ON DELETE RESTRICT,
  "name" varchar(20) NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE UNIQUE INDEX "sections_class_name_uidx" ON "sections" ("class_id", "name");
CREATE INDEX "sections_class_id_idx" ON "sections" ("class_id");

CREATE TABLE "students" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "student_code" varchar(40) NOT NULL,
  "full_name" varchar(160) NOT NULL,
  "father_name" varchar(160) NOT NULL,
  "mother_name" varchar(160),
  "date_of_birth" date,
  "gender" varchar(20),
  "photo_key" text,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE UNIQUE INDEX "students_student_code_uidx" ON "students" ("student_code");

CREATE TABLE "enrollments" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL REFERENCES "students"("id") ON DELETE RESTRICT,
  "academic_session_id" uuid NOT NULL REFERENCES "academic_sessions"("id") ON DELETE RESTRICT,
  "class_id" uuid NOT NULL REFERENCES "classes"("id") ON DELETE RESTRICT,
  "section_id" uuid REFERENCES "sections"("id") ON DELETE RESTRICT,
  "roll_number" varchar(30),
  "status" "enrollment_status" DEFAULT 'active' NOT NULL,
  "enrolled_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE UNIQUE INDEX "enrollments_student_session_uidx" ON "enrollments" ("student_id", "academic_session_id");
CREATE UNIQUE INDEX "enrollments_roll_session_class_uidx" ON "enrollments" ("academic_session_id", "class_id", "roll_number") WHERE "roll_number" IS NOT NULL;
CREATE INDEX "enrollments_session_class_idx" ON "enrollments" ("academic_session_id", "class_id");
CREATE INDEX "enrollments_section_id_idx" ON "enrollments" ("section_id");
