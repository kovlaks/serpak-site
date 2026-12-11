"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { christmasGiftCampaign, isChristmasGiftExpired } from "../../../lib/christmas-gift-campaign";
import styles from "./christmas-gift.module.css";

type GiftFormContent = {
  name: string;
  phone: string;
  address: string;
  optional: string;
  submit: string;
  submitting: string;
  followUp: string;
  privacyNotice: string;
  privacyLink: string;
  privacyPath: string;
  invalidPhone: string;
  success: string;
  failure: string;
  expired: string;
};

// Use the existing contact form's Formspree endpoint and phone format.
const FORM_ENDPOINT = "https://formspree.io/f/xwvyennd";

function isValidPhone(phone: string) {
  const digitCount = phone.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(phone) && digitCount >= 7 && digitCount <= 15;
}

export function ChristmasGiftForm({
  content,
  sourcePage,
  expiredOnServer,
}: {
  content: GiftFormContent;
  sourcePage: string;
  expiredOnServer: boolean;
}) {
  const id = useId();
  const pending = useRef(false);
  const [availability, setAvailability] = useState<"checking" | "open" | "expired">("checking");
  const [status, setStatus] = useState<"idle" | "submitting" | "invalidPhone" | "success" | "failure">("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // A cached page must check the deadline before showing any form controls.
  useEffect(() => {
    if (expiredOnServer) return;

    let timer: number | undefined;
    function checkExpiration() {
      window.clearTimeout(timer);
      const now = Date.now();
      if (isChristmasGiftExpired(now)) {
        setAvailability("expired");
        return;
      }

      setAvailability((current) => current === "checking" ? "open" : current);
      timer = window.setTimeout(
        checkExpiration,
        Math.min(christmasGiftCampaign.expiresAt - now, 2_147_483_647),
      );
    }

    checkExpiration();
    window.addEventListener("pageshow", checkExpiration);
    document.addEventListener("visibilitychange", checkExpiration);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", checkExpiration);
      document.removeEventListener("visibilitychange", checkExpiration);
    };
  }, [expiredOnServer]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (expiredOnServer || isChristmasGiftExpired()) {
      setAvailability("expired");
      return;
    }
    if (availability !== "open" || pending.current) return;

    const trimmedPhone = phone.trim();
    if (!isValidPhone(trimmedPhone)) {
      setStatus("invalidPhone");
      return;
    }

    const trimmedName = name.trim();
    const trimmedAddress = address.trim();
    pending.current = true;
    setStatus("submitting");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          campaign: christmasGiftCampaign.id,
          source_page: sourcePage,
          phone: trimmedPhone,
          ...(trimmedName && { name: trimmedName }),
          // Use the existing message field so the optional address is delivered with the request.
          ...(trimmedAddress && { message: `${content.address}: ${trimmedAddress}` }),
        }),
      });

      if (!response.ok) {
        setStatus("failure");
        return;
      }

      setStatus("success");
      setName("");
      setPhone("");
      setAddress("");
    } catch {
      setStatus("failure");
    } finally {
      pending.current = false;
    }
  }

  const expired = expiredOnServer || availability === "expired";
  const submitting = status === "submitting";
  const invalidPhone = status === "invalidPhone";
  const errorId = `${id}-phone-error`;

  return (
    <>
      {expired && <p className={styles.status} role="status">{content.expired}</p>}
      {!expired && availability === "open" && (
        <form className={styles.form} method="post" autoComplete="off" noValidate onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor={`${id}-name`}>
              {content.name} <span className={styles.optional}>{content.optional}</span>
            </label>
            <input id={`${id}-name`} value={name} onChange={(event) => setName(event.target.value)} disabled={submitting} />
          </div>
          <div className={styles.field}>
            <label htmlFor={`${id}-phone`}>{content.phone}</label>
            <input
              id={`${id}-phone`}
              type="tel"
              required
              maxLength={40}
              value={phone}
              onChange={(event) => {
                setPhone(event.target.value);
                if (invalidPhone) setStatus("idle");
              }}
              aria-invalid={invalidPhone || undefined}
              aria-describedby={invalidPhone ? errorId : undefined}
              disabled={submitting}
            />
            {invalidPhone && <p className={styles.error} id={errorId} role="alert">{content.invalidPhone}</p>}
          </div>
          <div className={styles.field}>
            <label htmlFor={`${id}-address`}>
              {content.address} <span className={styles.optional}>{content.optional}</span>
            </label>
            <input id={`${id}-address`} value={address} onChange={(event) => setAddress(event.target.value)} disabled={submitting} />
          </div>
          <button type="submit" className={styles.submit} disabled={submitting}>
            {submitting ? content.submitting : content.submit}
          </button>
          <div className={styles.finePrint}>
            <p>{content.followUp}</p>
            <p>{content.privacyNotice} <a href={content.privacyPath}>{content.privacyLink}</a>.</p>
          </div>
        </form>
      )}
      {status === "success" && <p className={styles.status} role="status">{content.success}</p>}
      {status === "failure" && <p className={styles.error} role="alert">{content.failure}</p>}
    </>
  );
}
