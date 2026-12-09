import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { callSchoolApi } from "@/lib/school-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestSchema = z.object({
  action: z.enum([
    "initialize",
    "createSession",
    "listSessions",
    "getClasses",
    "getStudents",
    "getMonthlyData",
    "importStudents",
    "exportStudents",
    "listPayments",
    "createPayment",
    "reversePayment",
  ]),
  session: z.string().regex(/^\d{4}-\d{2}$/).optional(),
  className: z.string().max(50).optional(),
  filters: z.record(z.string(), z.unknown()).optional(),
  payment: z.record(z.string(), z.unknown()).optional(),
  paymentId: z.string().max(200).optional(),
  reason: z.string().max(500).optional(),
  requestId: z.string().max(100).optional(),
  student: z.record(z.string(), z.unknown()).optional(),
  students: z.array(z.record(z.string(), z.unknown())).max(1000).optional(),
  mode: z.string().max(30).optional(),
});

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ ok: false, error: "Authentication required." }, { status: 401 });
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid school data request.", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const result = await callSchoolApi(parsed.data as Record<string, unknown>);
    return NextResponse.json(result, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "School data service unavailable.";
    return NextResponse.json({ ok: false, error: message }, { status: 502 });
  }
}
