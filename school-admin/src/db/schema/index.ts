import { sql } from "drizzle-orm";
import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  boolean,
  timestamp,
  date,
  integer,
  uniqueIndex,
  index,
  check,
} from "drizzle-orm/pg-core";

export const sessionStatus = pgEnum("academic_session_status", [
  "planned",
  "active",
  "archived",
]);

export const enrollmentStatus = pgEnum("enrollment_status", [
  "active",
  "completed",
  "transferred",
  "withdrawn",
]);

export const academicSessions = pgTable(
  "academic_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 9 }).notNull(),
    startDate: date("start_date", { mode: "string" }).notNull(),
    endDate: date("end_date", { mode: "string" }).notNull(),
    status: sessionStatus("status").notNull().default("planned"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    check("academic_sessions_date_range_check", sql`${table.endDate} > ${table.startDate}`),
    uniqueIndex("academic_sessions_name_uidx").on(table.name),
    uniqueIndex("academic_sessions_one_active_uidx")
      .on(table.status)
      .where(sql`${table.status} = 'active'`),
  ],
);

export const classes = pgTable(
  "classes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 50 }).notNull(),
    sortOrder: integer("sort_order").notNull(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    check("classes_sort_order_positive_check", sql`${table.sortOrder} > 0`),
    uniqueIndex("classes_name_uidx").on(table.name),
    uniqueIndex("classes_sort_order_uidx").on(table.sortOrder),
  ],
);

export const sections = pgTable(
  "sections",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    classId: uuid("class_id").notNull().references(() => classes.id, { onDelete: "restrict" }),
    name: varchar("name", { length: 20 }).notNull(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("sections_class_name_uidx").on(table.classId, table.name),
    index("sections_class_id_idx").on(table.classId),
  ],
);

export const students = pgTable(
  "students",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    studentCode: varchar("student_code", { length: 40 }).notNull(),
    fullName: varchar("full_name", { length: 160 }).notNull(),
    fatherName: varchar("father_name", { length: 160 }).notNull(),
    motherName: varchar("mother_name", { length: 160 }),
    dateOfBirth: date("date_of_birth", { mode: "string" }),
    gender: varchar("gender", { length: 20 }),
    photoKey: text("photo_key"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("students_student_code_uidx").on(table.studentCode)],
);

export const enrollments = pgTable(
  "enrollments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    studentId: uuid("student_id").notNull().references(() => students.id, { onDelete: "restrict" }),
    academicSessionId: uuid("academic_session_id").notNull().references(() => academicSessions.id, { onDelete: "restrict" }),
    classId: uuid("class_id").notNull().references(() => classes.id, { onDelete: "restrict" }),
    sectionId: uuid("section_id").references(() => sections.id, { onDelete: "restrict" }),
    rollNumber: varchar("roll_number", { length: 30 }),
    status: enrollmentStatus("status").notNull().default("active"),
    enrolledAt: timestamp("enrolled_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("enrollments_student_session_uidx").on(table.studentId, table.academicSessionId),
    uniqueIndex("enrollments_roll_session_class_uidx")
      .on(table.academicSessionId, table.classId, table.rollNumber)
      .where(sql`${table.rollNumber} is not null`),
    index("enrollments_session_class_idx").on(table.academicSessionId, table.classId),
    index("enrollments_section_id_idx").on(table.sectionId),
  ],
);

export * from "./auth";
