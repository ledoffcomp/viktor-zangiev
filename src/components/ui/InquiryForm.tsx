"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";

export type InquiryCategory = "cameo" | "booking" | "sponsorship" | "foundation";

interface FormValues {
  category: InquiryCategory;
  name: string;
  email: string;
  organization?: string;
  message: string;
}

export function dispatchInquiryCategory(category: InquiryCategory) {
  window.dispatchEvent(new CustomEvent("vz:select-inquiry-category", { detail: category }));
}

export function InquiryForm() {
  const t = useTranslations("booking.form");
  const locale = useLocale();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submissionId, setSubmissionId] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        category: z.enum(["cameo", "booking", "sponsorship", "foundation"]),
        name: z.string().trim().min(2, t("validation.nameMin")).max(120),
        email: z.string().trim().email(t("validation.emailInvalid")).max(160),
        organization: z.string().trim().max(160).optional(),
        message: z.string().trim().min(12, t("validation.messageMin")).max(2500),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      category: "booking",
      name: "",
      email: "",
      organization: "",
      message: "",
    },
  });

  const activeCategory = watch("category");

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<InquiryCategory>;
      if (custom.detail) {
        setValue("category", custom.detail, { shouldValidate: true });
        setStatus("idle");
      }
    };
    window.addEventListener("vz:select-inquiry-category", handler);
    return () => window.removeEventListener("vz:select-inquiry-category", handler);
  }, [setValue]);

  const onSubmit = async (values: FormValues) => {
    setStatus("submitting");
    setSubmissionId(null);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setStatus("error");
        return;
      }

      setSubmissionId(data.id ?? null);
      setStatus("success");
      reset({ category: values.category, name: "", email: "", organization: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const categories: InquiryCategory[] = ["cameo", "booking", "sponsorship", "foundation"];

  if (status === "success") {
    return (
      <div className="border border-[var(--line-bronze)] bg-[var(--bg-elevated)] p-8 md:p-10">
        <div className="flex items-center gap-3 text-[var(--accent-bronze)] mb-4">
          <CheckCircle2 size={22} strokeWidth={1.5} />
          <span className="eyebrow">{t("successTitle")}</span>
        </div>
        <p className="text-[15px] leading-relaxed text-[var(--text-chalk)]/90 mb-4">
          {t("successText")}
        </p>
        {submissionId && (
          <p className="font-mono-tabular text-xs text-[var(--text-muted)] mb-6">
            REF: {submissionId}
          </p>
        )}
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="editorial-btn"
        >
          <span>{t("heading")}</span>
        </button>
      </div>
    );
  }

  return (
    <form
      id="inquiry-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-[var(--line-hairline)] bg-[var(--bg-elevated)]/90 p-6 sm:p-8 md:p-10"
    >
      <p className="eyebrow mb-6">{t("heading")}</p>

      {/* Выбор типа обращения */}
      <div className="mb-7">
        <span className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
          {t("categoryLabel")}
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {categories.map((cat) => {
            const selected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setValue("category", cat, { shouldValidate: true })}
                className={`px-4 py-3 text-left text-xs font-mono-tabular uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                  selected
                    ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)]/20 text-[var(--text-chalk)]"
                    : "border-[var(--line-hairline)] text-[var(--text-muted)] hover:border-[var(--line-bronze)] hover:text-[var(--text-chalk)]"
                }`}
              >
                {t(`categories.${cat}`)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2"
          >
            {t("nameLabel")} *
          </label>
          <input
            id="inquiry-name"
            type="text"
            placeholder={t("namePlaceholder")}
            {...register("name")}
            className="w-full bg-transparent border-b border-[var(--line-hairline)] focus:border-[var(--accent-bronze)] py-2.5 text-sm text-[var(--text-chalk)] placeholder:text-[var(--text-faint)] outline-none transition-colors"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[#e07a7b]">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2"
          >
            {t("emailLabel")} *
          </label>
          <input
            id="inquiry-email"
            type="email"
            placeholder={t("emailPlaceholder")}
            {...register("email")}
            className="w-full bg-transparent border-b border-[var(--line-hairline)] focus:border-[var(--accent-bronze)] py-2.5 text-sm text-[var(--text-chalk)] placeholder:text-[var(--text-faint)] outline-none transition-colors"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#e07a7b]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="mb-5">
        <label
          htmlFor="inquiry-org"
          className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2"
        >
          {t("organizationLabel")}
        </label>
        <input
          id="inquiry-org"
          type="text"
          placeholder={t("organizationPlaceholder")}
          {...register("organization")}
          className="w-full bg-transparent border-b border-[var(--line-hairline)] focus:border-[var(--accent-bronze)] py-2.5 text-sm text-[var(--text-chalk)] placeholder:text-[var(--text-faint)] outline-none transition-colors"
        />
      </div>

      <div className="mb-7">
        <label
          htmlFor="inquiry-message"
          className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2"
        >
          {t("messageLabel")} *
        </label>
        <textarea
          id="inquiry-message"
          rows={4}
          placeholder={t("messagePlaceholder")}
          {...register("message")}
          className="w-full resize-none bg-transparent border-b border-[var(--line-hairline)] focus:border-[var(--accent-bronze)] py-2.5 text-sm text-[var(--text-chalk)] placeholder:text-[var(--text-faint)] outline-none transition-colors"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#e07a7b]">{errors.message.message}</p>
        )}
      </div>

      {status === "error" && (
        <p className="mb-5 text-xs text-[#e07a7b] border-l border-[#e07a7b] pl-3">
          {t("errorText")}
        </p>
      )}

      <MagneticButton>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="editorial-btn editorial-btn--solid disabled:opacity-60"
        >
          <Send size={14} strokeWidth={1.6} />
          <span>{status === "submitting" ? t("sending") : t("submit")}</span>
        </button>
      </MagneticButton>
    </form>
  );
}
