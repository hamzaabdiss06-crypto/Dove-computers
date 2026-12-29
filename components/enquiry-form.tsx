"use client";

import { useId, useState } from "react";
import { Check, Loader2, MessageCircle, Send } from "lucide-react";
import { categories } from "@/lib/products";
import { business, whatsappLink } from "@/lib/business";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "error";

interface FormState {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
  company: string;
}

const empty: FormState = {
  name: "",
  phone: "",
  email: "",
  interest: "",
  message: "",
  company: "",
};

const phonePattern = /^(\+?254|0)(7|1)\d{8}$/;

export function EnquiryForm({
  defaultInterest,
  className,
  compact = false,
}: {
  defaultInterest?: string;
  className?: string;
  compact?: boolean;
}) {
  const [values, setValues] = useState<FormState>({ ...empty, interest: defaultInterest ?? "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [whatsappHref, setWhatsappHref] = useState("");
  const fieldId = useId();

  const update = (key: keyof FormState) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!phonePattern.test(values.phone.replace(/[\s-]/g, "")))
      next.phone = "Enter a valid Kenyan mobile number, e.g. 0726 032 320.";
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
      next.email = "That email address doesn't look right.";
    if (values.message.trim().length < 5) next.message = "Tell us briefly what you need.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function composeMessage() {
    const lines = [
      `Hello Dove Computers, my name is ${values.name.trim()}.`,
      values.interest ? `I am interested in: ${values.interest}.` : "",
      values.message.trim(),
      `You can reach me on ${values.phone.trim()}.`,
      values.email ? `Email: ${values.email.trim()}` : "",
    ];
    return lines.filter(Boolean).join("\n");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    setServerMessage("");
    const message = composeMessage();
    setWhatsappHref(whatsappLink(message));

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, composed: message }),
      });

      const data: { ok?: boolean; delivered?: boolean; error?: string } = await response
        .json()
        .catch(() => ({}));

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try WhatsApp or call us.");
      }

      setStatus("sent");
      setServerMessage(
        data.delivered
          ? "Your enquiry has been sent to our team. We reply during shop hours."
          : "Your enquiry is ready — send it to us on WhatsApp and we will reply straight away.",
      );
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof Error
          ? error.message
          : "We couldn't send that. Please call or WhatsApp us instead.",
      );
    }
  }

  if (status === "sent") {
    return (
      <div className={cn("border border-ink-100 bg-white p-8", className)} role="status">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-100 text-accent">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-display text-[22px] tracking-[-0.02em]">Thank you, {values.name.split(" ")[0]}.</h3>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-ink-500">{serverMessage}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-accent">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setValues({ ...empty, interest: defaultInterest ?? "" });
              setStatus("idle");
            }}
            className="btn-ghost"
          >
            Send another enquiry
          </button>
        </div>
        <p className="mt-5 text-[12px] leading-relaxed text-ink-400">
          Prefer to talk? Call{" "}
          <a href={business.phones[0].tel} className="underline decoration-ink-200 underline-offset-4">
            {business.phones[0].display}
          </a>{" "}
          during shop hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("space-y-5", className)}>
      <div className={cn("grid gap-5", compact ? "sm:grid-cols-1" : "sm:grid-cols-2")}>
        <div>
          <label htmlFor={`${fieldId}-name`} className="eyebrow">
            Your name
          </label>
          <input
            id={`${fieldId}-name`}
            name="name"
            value={values.name}
            onChange={update("name")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${fieldId}-name-error` : undefined}
            className="field mt-2"
            placeholder="e.g. Amina Otieno"
          />
          {errors.name && (
            <p id={`${fieldId}-name-error`} className="mt-2 text-[12px] text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${fieldId}-phone`} className="eyebrow">
            Phone / WhatsApp
          </label>
          <input
            id={`${fieldId}-phone`}
            name="phone"
            value={values.phone}
            onChange={update("phone")}
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${fieldId}-phone-error` : undefined}
            className="field mt-2"
            placeholder="0726 032 320"
          />
          {errors.phone && (
            <p id={`${fieldId}-phone-error`} className="mt-2 text-[12px] text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${fieldId}-email`} className="eyebrow">
            Email <span className="normal-case tracking-normal text-ink-300">(optional)</span>
          </label>
          <input
            id={`${fieldId}-email`}
            name="email"
            type="email"
            value={values.email}
            onChange={update("email")}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${fieldId}-email-error` : undefined}
            className="field mt-2"
            placeholder="you@company.co.ke"
          />
          {errors.email && (
            <p id={`${fieldId}-email-error`} className="mt-2 text-[12px] text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${fieldId}-interest`} className="eyebrow">
            What do you need?
          </label>
          <select
            id={`${fieldId}-interest`}
            name="interest"
            value={values.interest}
            onChange={update("interest")}
            className="field mt-2 pr-6"
          >
            <option value="">General enquiry</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.name}>
                {category.name}
              </option>
            ))}
            <option value="Bulk / corporate order">Bulk or corporate order</option>
            <option value="Repair or support">Repair or support</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${fieldId}-message`} className="eyebrow">
          Message
        </label>
        <textarea
          id={`${fieldId}-message`}
          name="message"
          value={values.message}
          onChange={update("message")}
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${fieldId}-message-error` : undefined}
          className="field mt-2 resize-none"
          placeholder="Tell us the model, quantity or what you're trying to set up."
        />
        {errors.message && (
          <p id={`${fieldId}-message-error`} className="mt-2 text-[12px] text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot — hidden from people, ignored by the API when filled */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${fieldId}-company`}>Company</label>
        <input
          id={`${fieldId}-company`}
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={update("company")}
        />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className="btn-primary">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send enquiry
            </>
          )}
        </button>
        <p className="text-[11.5px] leading-relaxed text-ink-400">
          We use your details only to answer this enquiry.
        </p>
      </div>

      {status === "error" && (
        <p role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          {serverMessage}{" "}
          <a
            href={whatsappLink(composeMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Open WhatsApp instead
          </a>
        </p>
      )}
    </form>
  );
}
