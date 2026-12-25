"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  LoaderCircle,
  Printer,
  RotateCcw,
} from "lucide-react";
import {
  FIRST_STEP_FIELDS,
  NIMBUS_BRANCHES,
  NIMBUS_ELIGIBLE_YEAR,
  NIMBUS_EVENT,
} from "./nimbusConfig";
import {
  createCollegeEmail,
  generateCollegeEmail,
  getFieldError,
  normalizeStudentNumber,
  submitRegistration,
} from "./registrationApi";
import styles from "./RegistrationForm.module.css";

const INITIAL_VALUES = {
  fullName: "",
  studentNumber: "",
  email: "",
  phone: "",
  branch: "",
  year: NIMBUS_ELIGIBLE_YEAR,
  section: "",
  teamName: "",
  motivation: "",
};

function getInputClass(hasError, extraClass = "") {
  return [
    styles.input,
    hasError ? styles.inputError : styles.inputDefault,
    extraClass,
  ]
    .filter(Boolean)
    .join(" ");
}

export default function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    let active = true;

    if (
      values.fullName.trim().length >= 2 &&
      /^\d{7,8}$/.test(values.studentNumber)
    ) {
      generateCollegeEmail(values.fullName, values.studentNumber).then(
        (generated) => {
          if (active && generated) {
            setValues((current) =>
              current.email === generated
                ? current
                : { ...current, email: generated },
            );
          }
        },
      );
    }

    return () => {
      active = false;
    };
  }, [values.fullName, values.studentNumber]);

  useEffect(
    () => () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    },
    [],
  );

  function handleChange(field, rawValue) {
    const value =
      field === "studentNumber" ? normalizeStudentNumber(rawValue) : rawValue;
    const nextValues = { ...values, [field]: value };

    if (field === "fullName" || field === "studentNumber") {
      nextValues.email = createCollegeEmail(
        nextValues.fullName,
        nextValues.studentNumber,
      );
    }

    setValues(nextValues);
    setSubmissionError(null);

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

  function handleContinue() {
    setSubmissionError(null);
    const nextErrors = {};
    const nextTouched = {};

    for (const field of FIRST_STEP_FIELDS) {
      nextTouched[field] = true;
      const error = getFieldError(field, values);
      if (error) nextErrors[field] = error;
    }

    setTouched((current) => ({ ...current, ...nextTouched }));
    setErrors((current) => ({ ...current, ...nextErrors }));

    if (Object.keys(nextErrors).length === 0) {
      setStep(2);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (step === 1) {
      handleContinue();
      return;
    }

    setSubmissionError(null);
    setIsSubmitting(true);

    const result = await submitRegistration(values);
    setIsSubmitting(false);

    if (!result.success) {
      setSubmissionError(result.message);
      if (result.fieldErrors) {
        setErrors((current) => ({ ...current, ...result.fieldErrors }));
        setTouched((current) => ({
          ...current,
          fullName: true,
          studentNumber: true,
          email: true,
          phone: true,
          branch: true,
          year: true,
          section: true,
          teamName: true,
          motivation: true,
        }));
        if (FIRST_STEP_FIELDS.some((field) => result.fieldErrors[field])) {
          setStep(1);
        }
      }
      return;
    }

    setConfirmation(result.data);
  }

  async function handleCopyPassId() {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.passId);
      setCopied(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmissionError(null);
    setConfirmation(null);
    setCopied(false);
    setStep(1);
  }

  return (
    <aside
      id="register"
      aria-labelledby="register-card-title"
      className={styles.card}
    >
      <div className={styles.cardHeader}>
        <div>
          <p className={styles.eyebrow}>REGISTRATION PORTAL</p>
          <h2 id="register-card-title" className={styles.title}>
            {confirmation ? "Registration Confirmed" : "Participant Details"}
          </h2>
        </div>
        <span className={styles.badge}>
          {confirmation ? "Confirmed" : `0${step} / 02`}
        </span>
      </div>

      {confirmation ? (
        <div className={styles.confirmation}>
          <div className={styles.confirmationHeader}>
            <CheckCircle2
              className={styles.confirmationIcon}
              aria-hidden="true"
            />
            <div>
              <p className={styles.confirmationTitle}>
                Your seat for {NIMBUS_EVENT.eventName} is reserved.
              </p>
              <p className={styles.confirmationSubtitle}>
                Keep your Pass ID for check-in at {NIMBUS_EVENT.venue}.
              </p>
            </div>
          </div>

          <dl className={styles.summaryGrid}>
            <div>
              <dt className={styles.summaryLabel}>Name</dt>
              <dd className={styles.summaryValueMedium}>
                {confirmation.fullName}
              </dd>
            </div>
            <div>
              <dt className={styles.summaryLabel}>Student Number</dt>
              <dd className={styles.summaryValueMono}>
                {confirmation.studentNumber}
              </dd>
            </div>
            <div className={styles.summaryFull}>
              <dt className={styles.summaryLabel}>College Email</dt>
              <dd className={styles.summaryEmail}>{confirmation.email}</dd>
            </div>
            <div>
              <dt className={styles.summaryLabel}>Branch &amp; Section</dt>
              <dd className={styles.summaryValue}>
                {confirmation.branch} · {confirmation.section} (
                {confirmation.year})
              </dd>
            </div>
            <div>
              <dt className={styles.summaryLabel}>Pass ID</dt>
              <dd className={styles.summaryPassId}>{confirmation.passId}</dd>
            </div>
          </dl>

          <div className={styles.confirmationActions}>
            <button
              type="button"
              onClick={handleCopyPassId}
              className={styles.copyButton}
            >
              {copied ? (
                <>
                  <Check className={styles.smallIcon} aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className={styles.smallIcon} aria-hidden="true" />
                  Copy Pass ID
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className={styles.printButton}
            >
              <Printer className={styles.smallIcon} aria-hidden="true" />
              Print
            </button>
            <button
              type="button"
              onClick={handleReset}
              className={styles.resetButton}
            >
              <RotateCcw className={styles.smallIcon} aria-hidden="true" />
              New
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className={styles.form}>
          {submissionError && (
            <div role="alert" className={styles.alert}>
              <AlertCircle className={styles.alertIcon} aria-hidden="true" />
              <span>{submissionError}</span>
            </div>
          )}

          {step === 1 ? (
            <div key="step-1" className={styles.step}>
              <div>
                <label htmlFor="fullName" className={styles.label}>
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter Name"
                  value={values.fullName}
                  onChange={(event) =>
                    handleChange("fullName", event.target.value)
                  }
                  onBlur={() => handleBlur("fullName")}
                  className={getInputClass(Boolean(errors.fullName))}
                />
                {errors.fullName && (
                  <p className={styles.fieldError}>{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="studentNumber" className={styles.label}>
                  Student Number
                </label>
                <input
                  id="studentNumber"
                  name="studentNumber"
                  type="text"
                  inputMode="numeric"
                  maxLength={8}
                  placeholder="Enter Student Number"
                  value={values.studentNumber}
                  onChange={(event) =>
                    handleChange("studentNumber", event.target.value)
                  }
                  onBlur={() => handleBlur("studentNumber")}
                  className={getInputClass(Boolean(errors.studentNumber))}
                />
                {errors.studentNumber && (
                  <p className={styles.fieldError}>{errors.studentNumber}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className={styles.label}>
                  College Email (Auto-filled)
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  readOnly
                  placeholder="College Email (Auto-filled)"
                  value={values.email}
                  className={styles.emailReadOnly}
                />
                {errors.email && (
                  <p className={styles.fieldError}>{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className={styles.label}>
                  Phone / WhatsApp
                </label>
                <div className={styles.phoneWrap}>
                  <span className={styles.phonePrefix} aria-hidden="true">
                    +91
                  </span>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="98765 43210"
                    value={values.phone}
                    onChange={(event) =>
                      handleChange("phone", event.target.value)
                    }
                    onBlur={() => handleBlur("phone")}
                    className={getInputClass(
                      Boolean(errors.phone),
                      styles.phoneInput,
                    )}
                  />
                </div>
                {errors.phone && (
                  <p className={styles.fieldError}>{errors.phone}</p>
                )}
              </div>

              <button
                type="button"
                onClick={handleContinue}
                className={styles.primaryButtonFull}
              >
                Continue to Step 2
                <ArrowRight className={styles.buttonIcon} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div key="step-2" className={styles.step}>
              <div className={styles.rowGrid}>
                <div>
                  <label htmlFor="branch" className={styles.label}>
                    Branch
                  </label>
                  <select
                    id="branch"
                    name="branch"
                    value={values.branch}
                    onChange={(event) =>
                      handleChange("branch", event.target.value)
                    }
                    onBlur={() => handleBlur("branch")}
                    className={getInputClass(Boolean(errors.branch))}
                  >
                    <option value="" className={styles.optionMuted}>
                      Select
                    </option>
                    {NIMBUS_BRANCHES.map((branch) => (
                      <option
                        key={branch}
                        value={branch}
                        className={styles.option}
                      >
                        {branch}
                      </option>
                    ))}
                  </select>
                  {errors.branch && (
                    <p className={styles.fieldError}>{errors.branch}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="year" className={styles.label}>
                    Year
                  </label>
                  <input
                    id="year"
                    name="year"
                    type="text"
                    readOnly
                    value={NIMBUS_ELIGIBLE_YEAR}
                    className={styles.yearReadOnly}
                  />
                </div>

                <div className={styles.sectionField}>
                  <label htmlFor="section" className={styles.label}>
                    Section
                  </label>
                  <input
                    id="section"
                    name="section"
                    type="text"
                    placeholder="CS-2"
                    value={values.section}
                    onChange={(event) =>
                      handleChange("section", event.target.value)
                    }
                    onBlur={() => handleBlur("section")}
                    className={getInputClass(Boolean(errors.section))}
                  />
                  {errors.section && (
                    <p className={styles.fieldError}>{errors.section}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="teamName" className={styles.label}>
                  Team Name (Optional)
                </label>
                <input
                  id="teamName"
                  name="teamName"
                  type="text"
                  placeholder="Optional"
                  value={values.teamName}
                  onChange={(event) =>
                    handleChange("teamName", event.target.value)
                  }
                  onBlur={() => handleBlur("teamName")}
                  className={getInputClass(Boolean(errors.teamName))}
                />
                {errors.teamName && (
                  <p className={styles.fieldError}>{errors.teamName}</p>
                )}
              </div>

              <div>
                <div className={styles.labelRow}>
                  <label htmlFor="motivation" className={styles.labelInline}>
                    Why do you want to join?
                  </label>
                  <span className={styles.charCount}>
                    {values.motivation.length}/400
                  </span>
                </div>
                <textarea
                  id="motivation"
                  name="motivation"
                  rows={3}
                  maxLength={400}
                  placeholder="Share briefly what excites you about Nimbus 3.0..."
                  value={values.motivation}
                  onChange={(event) =>
                    handleChange("motivation", event.target.value)
                  }
                  onBlur={() => handleBlur("motivation")}
                  className={getInputClass(
                    Boolean(errors.motivation),
                    styles.textarea,
                  )}
                />
                {errors.motivation && (
                  <p className={styles.fieldError}>{errors.motivation}</p>
                )}
              </div>

              <div className={styles.stepTwoActions}>
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionError(null);
                    setStep(1);
                  }}
                  className={styles.backButton}
                >
                  <ArrowLeft className={styles.smallIcon} aria-hidden="true" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitButton}
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle
                        className={`${styles.buttonIcon} ${styles.spinner}`}
                        aria-hidden="true"
                      />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Registration
                      <ArrowRight
                        className={styles.buttonIcon}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <div aria-hidden="true" className={styles.progress}>
            <span
              className={`${styles.progressBar} ${
                step === 1 ? styles.progressActive : styles.progressInactive
              }`}
            />
            <span
              className={`${styles.progressBar} ${
                step === 2 ? styles.progressActive : styles.progressInactive
              }`}
            />
          </div>
        </form>
      )}
    </aside>
  );
}
