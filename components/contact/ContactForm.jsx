"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  Mail,
  RotateCcw,
} from "lucide-react";
import { CONTACT_INFO } from "./contactConfig";
import styles from "./Contact.module.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LENGTH = 1000;

const INITIAL_VALUES = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const FIELDS = ["name", "email", "subject", "message"];

function getFieldError(field, values) {
  const value = String(values[field] || "").trim();

  switch (field) {
    case "name":
      if (!value) return "Please enter your name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      if (value.length > 80) return "Name cannot exceed 80 characters.";
      return undefined;
    case "email":
      if (!value) return "Please enter your email address.";
      if (!EMAIL_REGEX.test(value)) return "Enter a valid email address.";
      return undefined;
    case "subject":
      if (!value) return "Please enter a subject.";
      if (value.length < 3) return "Subject must be at least 3 characters.";
      if (value.length > 140) return "Subject cannot exceed 140 characters.";
      return undefined;
    case "message":
      if (!value) return "Please tell us something in your message.";
      if (value.length < 10) return "Write at least 10 characters.";
      if (value.length > MAX_MESSAGE_LENGTH) {
        return `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`;
      }
      return undefined;
    default:
      return undefined;
  }
}

function buildMailtoHref(payload) {
  const subject = encodeURIComponent(`[Website Contact] ${payload.subject}`);
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
  );
  return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [deliveryMode, setDeliveryMode] = useState("local");

  function handleChange(field, nextValue) {
    const clamped =
      field === "message"
        ? nextValue.slice(0, MAX_MESSAGE_LENGTH)
        : nextValue;
    const nextValues = { ...values, [field]: clamped };

    setValues(nextValues);
    setSubmitError(null);

    if (touched[field]) {
      const error = getFieldError(field, nextValues);
      setErrors((current) => ({ ...current, [field]: error }));
    }
  }

  function handleBlur(field) {
    setTouched((current) => ({ ...current, [field]: true }));
    const error = getFieldError(field, values);
    setErrors((current) => ({ ...current, [field]: error }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors = {};
    const nextTouched = {};

    for (const field of FIELDS) {
      nextTouched[field] = true;
      const error = getFieldError(field, values);
      if (error) nextErrors[field] = error;
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const payload = {
      name: values.name.trim().replace(/\s+/g, " "),
      email: values.email.trim(),
      subject: values.subject.trim().replace(/\s+/g, " "),
      message: values.message.trim(),
    };

    const apiEndpoint = (process.env.NEXT_PUBLIC_CONTACT_API_URL || "").trim();
    setIsSubmitting(true);

    try {
      if (apiEndpoint) {
        const response = await fetch(apiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...payload,
            source: "ccc-website-contact",
          }),
        });

        if (!response.ok) {
          const body = await response.json().catch(() => ({}));
          throw new Error(
            body.message ||
              body.error ||
              "Could not send your message right now. Please try again.",
          );
        }

        setDeliveryMode("api");
      } else {
        await new Promise((resolve) => setTimeout(resolve, 450));
        setDeliveryMode("local");
      }

      setSubmittedPayload(payload);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your message.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setSubmittedPayload(null);
  }

  if (submittedPayload) {
    return (
      <section className={styles.formSection} aria-label="Message confirmation">
        <div className={styles.formCard}>
          <div className={styles.successWrap}>
            <div className={styles.successIconWrap} aria-hidden="true">
              <CheckCircle2 size={28} strokeWidth={1.8} />
            </div>

            <h2 className={styles.successTitle}>
              {deliveryMode === "api"
                ? "Message Sent Successfully"
                : "Message Prepared"}
            </h2>
            <p className={styles.successSubtitle}>
              {deliveryMode === "api"
                ? "Thanks for reaching out to Cloud Computing Cell. We'll get back to you soon."
                : "Thank you for reaching out! You can also launch your email app below to send this message directly to our inbox."}
            </p>

            <dl className={styles.receiptGrid}>
              <div className={styles.receiptRow}>
                <dt>From</dt>
                <dd>
                  {submittedPayload.name} ({submittedPayload.email})
                </dd>
              </div>
              <div className={styles.receiptRow}>
                <dt>Subject</dt>
                <dd>{submittedPayload.subject}</dd>
              </div>
              <div className={styles.receiptRow}>
                <dt>Message</dt>
                <dd>{submittedPayload.message}</dd>
              </div>
            </dl>

            <div className={styles.successActions}>
              <a
                href={buildMailtoHref(submittedPayload)}
                className={styles.submitBtn}
              >
                <span className={styles.submitBtnInner}>
                  <Mail size={16} aria-hidden="true" />
                  <span>Open in Email App</span>
                </span>
              </a>

              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={handleReset}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Send Another Message</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.formSection} aria-labelledby="send-message-heading">
      <div className={styles.formHeadingWrap}>
        <span className={styles.formEyebrow}>{CONTACT_INFO.formEyebrow}</span>
        <h2 id="send-message-heading" className={styles.formTitle}>
          {CONTACT_INFO.formTitle}
        </h2>
        <span className={styles.formAccentBar} aria-hidden="true" />
        <p className={styles.formSubtitle}>{CONTACT_INFO.formSubtitle}</p>
      </div>

      <div className={styles.formCard}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {submitError && (
            <div className={styles.alert} role="alert">
              <AlertCircle className={styles.alertIcon} aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          <div className={styles.twoColRow}>
            <div className={styles.fieldGroup}>
              <label className={styles.label} htmlFor="contact-name">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your Name"
                value={values.name}
                onChange={(event) => handleChange("name", event.target.value)}
                onBlur={() => handleBlur("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={`${styles.input} ${
                  errors.name ? styles.inputError : styles.inputDefault
                }`}
              />
              {errors.name && (
                <p id="contact-name-error" className={styles.fieldError}>
                  {errors.name}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label} htmlFor="contact-email">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your Email"
                value={values.email}
                onChange={(event) => handleChange("email", event.target.value)}
                onBlur={() => handleBlur("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                className={`${styles.input} ${
                  errors.email ? styles.inputError : styles.inputDefault
                }`}
              />
              {errors.email && (
                <p id="contact-email-error" className={styles.fieldError}>
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="contact-subject">
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Subject"
              value={values.subject}
              onChange={(event) => handleChange("subject", event.target.value)}
              onBlur={() => handleBlur("subject")}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "contact-subject-error" : undefined
              }
              className={`${styles.input} ${
                errors.subject ? styles.inputError : styles.inputDefault
              }`}
            />
            {errors.subject && (
              <p id="contact-subject-error" className={styles.fieldError}>
                {errors.subject}
              </p>
            )}
          </div>

          <div className={styles.fieldGroup}>
            <div className={styles.labelRow}>
              <label className={styles.labelInline} htmlFor="contact-message">
                Message
              </label>
              <span className={styles.charCount}>
                {values.message.length} / {MAX_MESSAGE_LENGTH}
              </span>
            </div>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell us something..."
              value={values.message}
              onChange={(event) => handleChange("message", event.target.value)}
              onBlur={() => handleBlur("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              className={`${styles.input} ${styles.textarea} ${
                errors.message ? styles.inputError : styles.inputDefault
              }`}
            />
            {errors.message && (
              <p id="contact-message-error" className={styles.fieldError}>
                {errors.message}
              </p>
            )}
          </div>

          <div className={styles.submitRow}>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
            >
              <span className={styles.submitBtnInner}>
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      size={16}
                      className={styles.spinner}
                      aria-hidden="true"
                    />
                    <span>SENDING...</span>
                  </>
                ) : (
                  <>
                    <span>SEND MESSAGE</span>
                    <ArrowRight
                      size={16}
                      className={styles.submitArrow}
                      aria-hidden="true"
                    />
                  </>
                )}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
