import { NextResponse } from "next/server";
import { z } from "zod";

const inquirySchema = z.object({
  category: z.enum(["cameo", "booking", "sponsorship", "foundation"]),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  organization: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().min(12).max(2500),
  locale: z.enum(["ru", "en", "ja"]).optional().default("ru"),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const parsed = inquirySchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "VALIDATION_ERROR",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const submissionId = `VZ-${Date.now().toString(36).toUpperCase()}`;

    // TODO: Подключить отправку в почту/CRM/Telegram через переменные окружения в продакшене.
    if (process.env.NODE_ENV !== "production") {
      console.info("[inquiry]", {
        submissionId,
        category: parsed.data.category,
        locale: parsed.data.locale,
        email: parsed.data.email,
      });
    }

    return NextResponse.json(
      {
        ok: true,
        id: submissionId,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "INVALID_JSON",
      },
      { status: 400 }
    );
  }
}
