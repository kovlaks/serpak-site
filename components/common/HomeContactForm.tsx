"use client";

import { FormEvent, useId, useRef, useState } from "react";
import { Button, buttonStyle } from "../layout/Button";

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
      variant: "landlord";
      language: Language;
      sourcePage: "/pl/landlord" | "/ru/landlord" | "/en/landlord";
      nameLabel: string;
      phoneLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
    }
  | {
      variant: "owner-inquiry";
      language: Language;
      sourcePage: "/pl" | "/ru" | "/en";
      nameLabel: string;
      phoneLabel: string;
    }
);

const FORM_ENDPOINT = "https://formspree.io/f/xwvyennd";
const ownerInquiryServices = [
  { value: "Najem Split", label: { ru: "Тариф Split", en: "Split Plan" } },
  { value: "Najem Solo", label: { ru: "Тариф Solo", en: "Solo Plan" } },
  { value: "Asystent Najmu", label: { ru: "Сопровождение аренды", en: "Rental Assistance" } },
  { value: "Wirtualny spacer 3D", label: { ru: "Виртуальный тур 3D", en: "3D Virtual Tour" } },
  { value: "Świadectwo charakterystyki energetycznej", label: { ru: "Сертификат энергоэффективности", en: "Energy Performance Certificate" } },
  { value: "Inna sprawa", label: { ru: "Другой вопрос", en: "Other enquiry" } },
];
const ownerMessageMaxLength = 2000;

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

const ownerInquiryCopy = {
  pl: {
    optional: "(opcjonalnie)",
    details: "Dodatkowe informacje (opcjonalnie)",
    service: "Interesuje mnie",
    selectService: "Wybierz usługę",
    message: "Wiadomość",
    messagePlaceholder: "Napisz, w czym możemy Ci pomóc...",
    phoneValidation: "Podaj prawidłowy numer telefonu.",
    messageValidation: `Wiadomość może zawierać maksymalnie ${ownerMessageMaxLength} znaków.`,
    success: statusMessages.pl.success,
    error: statusMessages.pl.error,
    submitting: null,
  },
  ru: {
    optional: "(необязательно)",
    details: "Дополнительная информация",
    service: "Меня интересует",
    selectService: "Выберите услугу",
    message: "Сообщение",
    messagePlaceholder: "Напишите, чем мы можем вам помочь...",
    phoneValidation: "Введите корректный номер телефона.",
    messageValidation: `Сообщение может содержать не более ${ownerMessageMaxLength} символов.`,
    success: "Спасибо. Мы получили вашу заявку и свяжемся с вами в ближайшее время.",
    error: statusMessages.ru.error,
    submitting: "Отправляем...",
  },
  en: {
    optional: "(optional)",
    details: "Additional information",
    service: "I am interested in",
    selectService: "Select a service",
    message: "Message",
    messagePlaceholder: "Tell us how we can help...",
    phoneValidation: "Please enter a valid phone number.",
    messageValidation: `Your message may contain a maximum of ${ownerMessageMaxLength.toLocaleString("en-GB")} characters.`,
    success: "Thank you. We have received your enquiry and will contact you as soon as possible.",
    error: "We could not submit your enquiry. Please try again or contact us directly.",
    submitting: "Sending...",
  },
};

function isValidPhone(phone: string) {
  const digitCount = phone.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(phone) && digitCount >= 7 && digitCount <= 15;
}

export default function HomeContactForm(props: HomeContactFormProps) {
  const { language, sourcePage, submitLabel } = props;
  const isOwnerInquiry = props.variant === "owner-inquiry";
  const isLandlord = props.variant === "landlord";
  const hasLabels = isOwnerInquiry || isLandlord;
  const ownerCopy = ownerInquiryCopy[language];
  const nameId = useId();
  const phoneId = useId();
  const detailsId = useId();
  const statusId = useId();
  const messageId = useId();
  const pendingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [service, setService] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | "validation"; text: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedPhone = phone.trim();
    if (isOwnerInquiry && pendingRef.current) return;
    if (isOwnerInquiry ? !isValidPhone(trimmedPhone) : !name.trim() || !trimmedPhone) {
      setStatus({
        type: "validation",
        text: isOwnerInquiry ? ownerCopy.phoneValidation : statusMessages[language].validation,
      });
      if (isLandlord) (name.trim() ? phoneInputRef : nameInputRef).current?.focus();
      return;
    }

    const trimmedMessage = message.trim();
    if (isOwnerInquiry && trimmedMessage.length > ownerMessageMaxLength) {
      setDetailsOpen(true);
      setStatus({ type: "error", text: ownerCopy.messageValidation });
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
          message: trimmedMessage,
          ...(isOwnerInquiry && ownerInquiryServices.some(({ value }) => value === service) ? { service } : {}),
          page_language: language,
          source_page: sourcePage,
          source: "SERPAKOWSKI website",
          submitted_at: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setStatus({ type: "success", text: isOwnerInquiry ? ownerCopy.success : statusMessages[language].success });
      setName("");
      setPhone("");
      setMessage("");
      setService("");
    } catch {
      setStatus({ type: "error", text: isOwnerInquiry ? ownerCopy.error : statusMessages[language].error });
    } finally {
      pendingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const invalidName = isLandlord && status?.type === "validation" && !name.trim();
  const invalidPhone = isLandlord && status?.type === "validation" && !phone.trim();
  const controlClass = `w-full rounded-xl bg-white/5 px-4 py-3 text-white placeholder-neutral-300/70 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300 text-sm${hasLabels ? " max-sm:text-base" : ""}`;
  const nameField = (
    <input
      id={hasLabels ? nameId : undefined}
      ref={nameInputRef}
      name="name"
      placeholder={hasLabels ? undefined : props.namePlaceholder}
      autoComplete={hasLabels ? "given-name" : undefined}
      required={isLandlord || undefined}
      aria-invalid={invalidName || undefined}
      aria-describedby={invalidName ? statusId : undefined}
      maxLength={isOwnerInquiry ? 120 : undefined}
      value={name}
      onChange={(event) => {
        setName(event.target.value);
        if (isLandlord && status?.type === "validation" && event.target.value.trim() && phone.trim()) setStatus(null);
      }}
      className={controlClass}
    />
  );
  const phoneField = (
    <input
      id={hasLabels ? phoneId : undefined}
      ref={phoneInputRef}
      name="phone"
      type={hasLabels ? "tel" : undefined}
      placeholder={hasLabels ? undefined : props.phonePlaceholder}
      autoComplete={hasLabels ? "tel" : undefined}
      required={hasLabels || undefined}
      maxLength={isOwnerInquiry ? 40 : undefined}
      value={phone}
      aria-invalid={(isOwnerInquiry && status?.type === "validation") || invalidPhone || undefined}
      aria-describedby={(isOwnerInquiry && status?.type === "validation") || invalidPhone ? statusId : undefined}
      onChange={(event) => {
        setPhone(event.target.value);
        if (status?.type === "validation" && (isOwnerInquiry || (isLandlord && event.target.value.trim() && name.trim()))) setStatus(null);
      }}
      className={controlClass}
    />
  );

  return (
    <form className="grid gap-4" method={isOwnerInquiry ? "post" : undefined} onSubmit={handleSubmit} noValidate aria-busy={hasLabels ? isSubmitting : undefined}>
      {isOwnerInquiry ? (
        <>
          <div className="grid gap-2">
            <label htmlFor={nameId} className="text-sm font-semibold text-white">
              {props.nameLabel} <span className="font-normal text-neutral-300">{ownerCopy.optional}</span>
            </label>
            {nameField}
          </div>
          <div className="grid gap-2">
            <label htmlFor={phoneId} className="text-sm font-semibold text-white">{props.phoneLabel}</label>
            {phoneField}
          </div>
          <div>
            <button
              type="button"
              aria-expanded={detailsOpen}
              aria-controls={detailsId}
              onClick={() => setDetailsOpen(!detailsOpen)}
              className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-4 text-left text-sm font-semibold text-neutral-200/90 motion-safe:transition-colors hover:bg-white/10 hover:text-white"
            >
              {ownerCopy.details}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`size-4 shrink-0 ${detailsOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div id={detailsId} hidden={!detailsOpen}>
              <div className="mt-2 grid min-w-0 gap-4">
                <div className="grid min-w-0 gap-2">
                  <label htmlFor={`${detailsId}-service`} className="text-sm font-semibold">{ownerCopy.service}</label>
                  <select
                    id={`${detailsId}-service`}
                    name="service"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className={controlClass}
                  >
                    <option value="">{ownerCopy.selectService}</option>
                    {ownerInquiryServices.map(({ value, label }) => (
                      <option key={value} value={value}>{language === "pl" ? value : label[language]}</option>
                    ))}
                  </select>
                </div>
                <div className="grid min-w-0 gap-2">
                  <label htmlFor={`${detailsId}-message`} className="text-sm font-semibold">
                    {ownerCopy.message}{" "}<span className="font-normal">{ownerCopy.optional}</span>
                  </label>
                  <textarea
                    id={`${detailsId}-message`}
                    name="message"
                    placeholder={ownerCopy.messagePlaceholder}
                    rows={3}
                    maxLength={ownerMessageMaxLength}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className={`${controlClass} resize-y`}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      ) : isLandlord ? (
        <>
          <div className="grid gap-2">
            <label htmlFor={nameId} className="text-sm font-semibold text-white">{props.nameLabel}</label>
            {nameField}
          </div>
          <div className="grid gap-2">
            <label htmlFor={phoneId} className="text-sm font-semibold text-white">{props.phoneLabel}</label>
            {phoneField}
          </div>
          <div className="grid gap-2">
            <label htmlFor={messageId} className="text-sm font-semibold text-white">
              {props.messageLabel}{" "}<span className="font-normal text-neutral-300">{ownerCopy.optional}</span>
            </label>
            <textarea
              id={messageId}
              name="message"
              placeholder={props.messagePlaceholder}
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={`${controlClass} resize-y`}
            />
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
      {isLandlord ? (
        <>
          <p role="status" className={status?.type === "success" ? "text-xs text-emerald-300" : "sr-only"}>
            {status?.type === "success" ? status.text : ""}
          </p>
          <p role="alert" id={statusId} className={status && status.type !== "success" ? "text-xs text-rose-300" : "sr-only"}>
            {status && status.type !== "success" ? status.text : ""}
          </p>
        </>
      ) : status ? (
        <p
          id={isOwnerInquiry ? statusId : undefined}
          role={isOwnerInquiry ? (status.type === "success" ? "status" : "alert") : undefined}
          className={`text-xs ${status.type === "success" ? "text-emerald-300" : "text-rose-300"}`}
        >
          {status.text}
        </p>
      ) : null}
      {isOwnerInquiry ? (
        <button type="submit" disabled={isSubmitting} className={buttonStyle(isSubmitting)}>
          {isSubmitting && ownerCopy.submitting ? ownerCopy.submitting : submitLabel}
        </button>
      ) : isLandlord ? (
        <button type="submit" disabled={isSubmitting} className={`${buttonStyle(isSubmitting)} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300`}>
          {submitLabel}
        </button>
      ) : <Button disabled={isSubmitting}>{submitLabel}</Button>}
    </form>
  );
}
