"use client";

import { FormEvent, useId, useRef, useState } from "react";
import { Button } from "../layout/Button";

type Language = "ru" | "pl" | "en";

type HomeContactFormProps = {
  submitLabel: string;
} & (
  | {
      variant?: never;
      language: Language;
      sourcePage: "/" | "/pl" | "/en" | "/ru/landlord" | "/pl/landlord" | "/en/landlord";
      namePlaceholder: string;
      phonePlaceholder: string;
      messagePlaceholder: string;
    }
  | {
      variant: "owner-inquiry";
      language: "pl";
      sourcePage: "/pl";
      nameLabel: string;
      phoneLabel: string;
    }
);

const FORM_ENDPOINT = "https://formspree.io/f/xwvyennd";

const statusMessages: Record<Language, { success: string; error: string; validation: string }> = {
  ru: {
    success: "Спасибо. Мы получили заявку и свяжемся с вами как можно скорее.",
    error: "Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с нами напрямую.",
    validation: "Пожалуйста, укажите имя и телефон.",
  },
  pl: {
    success: "Dziękujemy. Otrzymaliśmy zgłoszenie i skontaktujemy się z Tobą tak szybko, jak to możliwe.",
    error: "Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub skontaktuj się z nami bezpośrednio.",
    validation: "Proszę podać imię i telefon.",
  },
  en: {
    success: "Thank you. We received your request and will contact you as soon as possible.",
    error: "Could not send your request. Please try again or contact us directly.",
    validation: "Please enter your name and phone number.",
  },
};

function isValidPhone(phone: string) {
  const digitCount = phone.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(phone) && digitCount >= 7 && digitCount <= 15;
}

export default function HomeContactForm(props: HomeContactFormProps) {
  const { language, sourcePage, submitLabel } = props;
  const isOwnerInquiry = props.variant === "owner-inquiry";
  const nameId = useId();
  const phoneId = useId();
  const statusId = useId();
  const pendingRef = useRef(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | "validation"; text: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedPhone = phone.trim();
    if (isOwnerInquiry && pendingRef.current) return;
    if (isOwnerInquiry ? !isValidPhone(trimmedPhone) : !name.trim() || !trimmedPhone) {
      setStatus({
        type: "validation",
        text: isOwnerInquiry ? "Podaj prawidłowy numer telefonu." : statusMessages[language].validation,
      });
      return;
    }

    pendingRef.current = true;
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: trimmedPhone,
          message: message.trim(),
          page_language: language,
          source_page: sourcePage,
          source: "SERPAKOWSKI website",
          submitted_at: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setStatus({ type: "success", text: statusMessages[language].success });
      setName("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus({ type: "error", text: statusMessages[language].error });
    } finally {
      pendingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const controlClass = `w-full rounded-xl bg-white/5 px-4 py-3 text-white placeholder-neutral-300/70 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300 ${isOwnerInquiry ? "text-base" : "text-sm"}`;
  const nameField = (
    <input
      id={isOwnerInquiry ? nameId : undefined}
      name="name"
      placeholder={isOwnerInquiry ? undefined : props.namePlaceholder}
      autoComplete={isOwnerInquiry ? "given-name" : undefined}
      maxLength={isOwnerInquiry ? 120 : undefined}
      value={name}
      onChange={(event) => setName(event.target.value)}
      className={controlClass}
    />
  );
  const phoneField = (
    <input
      id={isOwnerInquiry ? phoneId : undefined}
      name="phone"
      type={isOwnerInquiry ? "tel" : undefined}
      placeholder={isOwnerInquiry ? undefined : props.phonePlaceholder}
      autoComplete={isOwnerInquiry ? "tel" : undefined}
      required={isOwnerInquiry || undefined}
      maxLength={isOwnerInquiry ? 40 : undefined}
      value={phone}
      aria-invalid={isOwnerInquiry && status?.type === "validation" ? true : undefined}
      aria-describedby={isOwnerInquiry && status?.type === "validation" ? statusId : undefined}
      onChange={(event) => {
        setPhone(event.target.value);
        if (isOwnerInquiry && status?.type === "validation") setStatus(null);
      }}
      className={controlClass}
    />
  );

  return (
    <form className="grid gap-4" method={isOwnerInquiry ? "post" : undefined} onSubmit={handleSubmit} noValidate aria-busy={isOwnerInquiry ? isSubmitting : undefined}>
      {isOwnerInquiry ? (
        <>
          <div className="grid gap-2">
            <label htmlFor={nameId} className="text-sm font-semibold text-white">
              {props.nameLabel} <span className="font-normal text-neutral-300">(opcjonalnie)</span>
            </label>
            {nameField}
          </div>
          <div className="grid gap-2">
            <label htmlFor={phoneId} className="text-sm font-semibold text-white">{props.phoneLabel}</label>
            {phoneField}
          </div>
        </>
      ) : (
        <>
          {nameField}
          {phoneField}
          <textarea
            name="message"
            placeholder={props.messagePlaceholder}
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className={controlClass}
          />
        </>
      )}
      {status ? (
        <p
          id={isOwnerInquiry ? statusId : undefined}
          role={isOwnerInquiry ? (status.type === "success" ? "status" : "alert") : undefined}
          className={`text-xs ${status.type === "success" ? "text-emerald-300" : "text-rose-300"}`}
        >
          {status.text}
        </p>
      ) : null}
      {isOwnerInquiry ? (
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-semibold tracking-wide text-[#0C2D3A] shadow-md transition hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitLabel}
        </button>
      ) : <Button disabled={isSubmitting}>{submitLabel}</Button>}
    </form>
  );
}
