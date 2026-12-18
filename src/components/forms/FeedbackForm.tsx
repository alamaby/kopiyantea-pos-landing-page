"use client";

import { useEffect, useState } from "react";
import {
  ArrowSquareOut,
  CheckCircle,
  EnvelopeSimple,
  PaperPlaneTilt,
  WarningCircle,
} from "@phosphor-icons/react";
import { SUPPORT_EMAIL } from "@/lib/env";
import type { Dictionary } from "@/lib/i18n";

interface FeedbackFormProps {
  dict: Dictionary;
  publicGoogleFormUrl: string | null;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FeedbackForm({
  dict,
  publicGoogleFormUrl,
}: FeedbackFormProps) {
  const copy = dict.feedback;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(
    copy.fields.categories[0]?.value ?? "bug"
  );
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [challengeToken, setChallengeToken] = useState<string>("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string>("");

  const fetchToken = async () => {
    try {
      const response = await fetch("/api/feedback", {
        method: "GET",
        cache: "no-store",
      });
      if (!response.ok) return;
      const data = (await response.json()) as { token?: string };
      if (data.token) {
        setChallengeToken(data.token);
      }
    } catch {
      // Token will be retried on submit if needed.
    }
  };

  useEffect(() => {
    void fetchToken();
  }, []);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      next.name = copy.validation.nameRequired;
    }
    if (!trimmedEmail) {
      next.email = copy.validation.emailRequired;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      next.email = copy.validation.emailInvalid;
    }
    if (!trimmedMessage) {
      next.message = copy.validation.messageRequired;
    } else if (trimmedMessage.length < 12) {
      next.message = copy.validation.messageTooShort;
    }

    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const fieldErrors = validate();
    setErrors(fieldErrors);
    setServerError("");

    if (Object.keys(fieldErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category,
          message: message.trim(),
          locale: dict.locale,
          website: honeypot,
          challengeToken,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
      };

      if (response.ok && payload.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setErrors({});
        return;
      }

      setStatus("error");
      switch (payload.code) {
        case "not_configured":
          setServerError(copy.status.errorNotConfigured);
          break;
        case "too_fast":
          setServerError(copy.status.errorTooFast);
          break;
        case "rate_limited":
          setServerError(copy.status.errorRateLimit);
          break;
        default:
          setServerError(copy.status.errorGeneric);
      }
    } catch {
      setStatus("error");
      setServerError(copy.status.errorGeneric);
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setServerError("");
    void fetchToken();
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-2xl border border-[#0284C7] bg-[#181818] p-6"
      >
        <div className="flex items-center gap-2">
          <CheckCircle
            size={24}
            weight="fill"
            className="shrink-0 text-[#38BDF8]"
            aria-hidden="true"
          />
          <h2 className="heading-6 text-[#FFFFFF]">
            {copy.status.successTitle}
          </h2>
        </div>
        <p className="body-6 text-[#C4C4C4]">{copy.status.successBody}</p>
        <button
          type="button"
          onClick={handleReset}
          className="btn-secondary button-sm"
        >
          {copy.status.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Composed getting-started state (B9) */}
      <div className="rounded-2xl border border-[#313131] bg-[#181818] p-6">
        <h2 className="title-2 text-[#FFFFFF]">{copy.emptyNoticeTitle}</h2>
        <p className="body-6 mt-2 text-[#C4C4C4]">{copy.emptyNoticeBody}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {publicGoogleFormUrl && (
            <a
              href={publicGoogleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary button-sm"
            >
              <span>{copy.directFormLabel}</span>
              <ArrowSquareOut size={16} weight="bold" aria-hidden="true" />
            </a>
          )}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="btn-secondary button-sm"
          >
            <EnvelopeSimple size={16} weight="regular" aria-hidden="true" />
            <span>{copy.directEmailLabel}</span>
          </a>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-6 rounded-2xl border border-[#313131] bg-[#181818] p-6"
      >
        {/* First-party honeypot field hidden from human users */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="feedback-website">Website</label>
          <input
            id="feedback-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="feedback-name" className="title-4 text-[#FFFFFF]">
              {copy.fields.nameLabel}
            </label>
            <input
              id="feedback-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              placeholder={copy.fields.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "feedback-name-error" : undefined}
              className="body-6 rounded-lg border border-[#313131] bg-[#272727] px-3 py-2 text-[#FFFFFF] placeholder:text-[#9B9B9B] transition-colors duration-300 focus:border-[#5EEAD4]"
            />
            {errors.name && (
              <p
                id="feedback-name-error"
                className="caption-2 flex items-center gap-1 text-[#F87171]"
              >
                <WarningCircle size={14} weight="fill" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="feedback-email" className="title-4 text-[#FFFFFF]">
              {copy.fields.emailLabel}
            </label>
            <input
              id="feedback-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder={copy.fields.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "feedback-email-error" : undefined
              }
              className="body-6 rounded-lg border border-[#313131] bg-[#272727] px-3 py-2 text-[#FFFFFF] placeholder:text-[#9B9B9B] transition-colors duration-300 focus:border-[#5EEAD4]"
            />
            {errors.email && (
              <p
                id="feedback-email-error"
                className="caption-2 flex items-center gap-1 text-[#F87171]"
              >
                <WarningCircle size={14} weight="fill" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="feedback-category" className="title-4 text-[#FFFFFF]">
            {copy.fields.categoryLabel}
          </label>
          <select
            id="feedback-category"
            name="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="body-6 rounded-lg border border-[#313131] bg-[#272727] px-3 py-2 text-[#FFFFFF] transition-colors duration-300 focus:border-[#5EEAD4]"
          >
            {copy.fields.categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="feedback-message" className="title-4 text-[#FFFFFF]">
            {copy.fields.messageLabel}
          </label>
          <textarea
            id="feedback-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (errors.message) {
                setErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            placeholder={copy.fields.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "feedback-message-error" : undefined
            }
            className="body-6 rounded-lg border border-[#313131] bg-[#272727] px-3 py-2 text-[#FFFFFF] placeholder:text-[#9B9B9B] transition-colors duration-300 focus:border-[#5EEAD4]"
          />
          {errors.message && (
            <p
              id="feedback-message-error"
              className="caption-2 flex items-center gap-1 text-[#F87171]"
            >
              <WarningCircle size={14} weight="fill" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {/* B9 Skeleton loading indicator while submitting (never a circular spinner) */}
        {status === "submitting" && (
          <div
            aria-live="polite"
            className="flex flex-col gap-2 rounded-lg border border-[#313131] bg-[#1F1F1F] p-3"
          >
            <div className="h-3 w-2/3 animate-pulse rounded bg-[#272727]" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-[#272727]" />
          </div>
        )}

        {/* B9 Inline specific error state */}
        {status === "error" && serverError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-[#DC2626] bg-[#1F1F1F] p-4"
          >
            <WarningCircle
              size={20}
              weight="fill"
              className="mt-0.5 shrink-0 text-[#F87171]"
              aria-hidden="true"
            />
            <p className="body-6 text-[#FFFFFF]">{serverError}</p>
          </div>
        )}

        <div className="flex items-center justify-start">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-primary button-md w-full sm:w-auto"
          >
            <PaperPlaneTilt size={18} weight="fill" aria-hidden="true" />
            <span>
              {status === "submitting"
                ? copy.fields.submittingButton
                : copy.fields.submitButton}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
