import {
  ALL_FIELDS,
  NIMBUS_ELIGIBLE_YEAR,
  NIMBUS_EVENT,
} from "./nimbusConfig";

const API_CONFIG = {
  baseUrl: (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/+$/, ""),
  registerPath:
    process.env.NEXT_PUBLIC_API_REGISTER_PATH || "/api/v1/registrations",
  lookupPath:
    process.env.NEXT_PUBLIC_API_LOOKUP_PATH || "/api/v1/registrations/lookup",
  timeoutMs: 12000,
};

const COLLEGE_EMAIL_REGEX = /^[a-z0-9]+@akgec\.ac\.in$/;
const STUDENT_NUMBER_REGEX = /^\d{7,8}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const MOCK_STORAGE_KEY = "ccc_nimbus_3_mock_registrations";

function isMockMode() {
  return (
    process.env.NEXT_PUBLIC_USE_MOCK_API === "true" ||
    API_CONFIG.baseUrl.length === 0
  );
}

export function normalizeStudentNumber(value) {
  return String(value || "")
    .replace(/\D/g, "")
    .slice(0, 8);
}

export function normalizePhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits.slice(0, 10);
}

export function createCollegeEmail(fullName, studentNumber) {
  const firstName = String(fullName || "")
    .trim()
    .split(/\s+/)[0]
    ?.toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const digits = normalizeStudentNumber(studentNumber);

  return firstName && digits ? `${firstName}${digits}@akgec.ac.in` : "";
}

function generatePassId(studentNumber) {
  const suffix =
    String(studentNumber || "")
      .replace(/[^A-Z0-9]/gi, "")
      .slice(-4) || "0000";
  const token = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `NMB3-${suffix}-${token}`;
}

function readMockRegistrations() {
  try {
    const raw = window.localStorage.getItem(MOCK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getFieldError(field, values) {
  switch (field) {
    case "fullName": {
      const name = String(values.fullName || "").trim();
      if (!name) return "Full name is required.";
      if (name.length < 2) return "Enter at least 2 characters.";
      if (name.length > 80) return "Name cannot exceed 80 characters.";
      return undefined;
    }
    case "studentNumber": {
      const number = normalizeStudentNumber(values.studentNumber);
      if (!number) return "Student number is required.";
      if (!STUDENT_NUMBER_REGEX.test(number)) {
        return "Enter a valid 7 or 8 digit AKGEC student number.";
      }
      return undefined;
    }
    case "email": {
      const generated = createCollegeEmail(
        values.fullName,
        values.studentNumber,
      );
      const email = String(values.email || generated)
        .trim()
        .toLowerCase();
      if (!email || !COLLEGE_EMAIL_REGEX.test(email)) {
        return "Enter valid Full Name & Student Number to generate your @akgec.ac.in email.";
      }
      return undefined;
    }
    case "phone": {
      const phone = normalizePhone(values.phone);
      if (!phone) return "Phone / WhatsApp number is required.";
      if (!PHONE_REGEX.test(phone)) {
        return "Enter a valid 10-digit Indian mobile number.";
      }
      return undefined;
    }
    case "branch":
      if (!String(values.branch || "").trim()) {
        return "Select your B.Tech branch.";
      }
      return undefined;
    case "year":
      if (values.year !== NIMBUS_ELIGIBLE_YEAR) {
        return "NIMBUS 3.0 is open only for 1st Year students.";
      }
      return undefined;
    case "section": {
      const section = String(values.section || "").trim();
      if (!section) return "Section is required (e.g., CS-2).";
      if (section.length > 16) return "Enter a valid section.";
      return undefined;
    }
    case "teamName":
      if ((values.teamName?.trim() || "").length > 40) {
        return "Team name cannot exceed 40 characters.";
      }
      return undefined;
    case "motivation": {
      const motivation = String(values.motivation || "").trim();
      if (!motivation) return "Share a brief line on why you want to join.";
      if (motivation.length < 10) return "Write at least 10 characters.";
      if (motivation.length > 400) return "Keep response under 400 characters.";
      return undefined;
    }
    default:
      return undefined;
  }
}

export function validateRegistration(values) {
  const errors = {};
  for (const field of ALL_FIELDS) {
    const message = getFieldError(field, values);
    if (message) errors[field] = message;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export async function generateCollegeEmail(fullName, studentNumber) {
  const fallback = createCollegeEmail(fullName, studentNumber);
  if (!fallback || isMockMode()) return fallback;

  try {
    const response = await fetch(
      `${API_CONFIG.baseUrl}/api/otp/generate-email`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ fullName, studentNumber }),
      },
    );
    if (!response.ok) return fallback;
    const data = await response.json();
    return data.email || fallback;
  } catch {
    return fallback;
  }
}

async function submitMockRegistration(payload) {
  await new Promise((resolve) => setTimeout(resolve, 700));

  const existing = readMockRegistrations();
  const duplicate = existing.find(
    (entry) =>
      entry.email.toLowerCase() === payload.email.toLowerCase() ||
      entry.studentNumber === payload.studentNumber,
  );

  if (duplicate) {
    const isEmailMatch =
      duplicate.email.toLowerCase() === payload.email.toLowerCase();
    return {
      success: false,
      code: "DUPLICATE_EMAIL",
      message: `Already registered under Pass ID ${duplicate.passId}.`,
      fieldErrors: isEmailMatch
        ? {
            email:
              "This AKGEC email is already registered for NIMBUS 3.0.",
          }
        : {
            studentNumber: "This student number is already registered.",
          },
    };
  }

  const record = {
    ...payload,
    passId: generatePassId(payload.studentNumber),
    registeredAt: new Date().toISOString(),
    status: "CONFIRMED",
    eventCode: NIMBUS_EVENT.eventCode,
  };

  try {
    window.localStorage.setItem(
      MOCK_STORAGE_KEY,
      JSON.stringify([record, ...existing]),
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }

  return {
    success: true,
    mode: "mock",
    message:
      "Registration confirmed in local mock mode. Set NEXT_PUBLIC_API_BASE_URL when the backend API goes live.",
    data: record,
  };
}

async function submitLiveRegistration(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    const response = await fetch(
      `${API_CONFIG.baseUrl}${API_CONFIG.registerPath}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          eventCode: NIMBUS_EVENT.eventCode,
          fullName: payload.fullName,
          studentNumber: payload.studentNumber,
          collegeEmail: payload.email,
          email: payload.email,
          phone: payload.phone,
          branch: payload.branch,
          year: payload.year,
          section: payload.section,
          teamName: payload.teamName || undefined,
          motivation: payload.motivation,
        }),
        signal: controller.signal,
      },
    );

    const body = await response.json().catch(() => ({}));

    if (!response.ok) {
      const code =
        response.status === 409
          ? "DUPLICATE_EMAIL"
          : response.status === 400 || response.status === 422
            ? "VALIDATION_ERROR"
            : "SERVER_ERROR";

      return {
        success: false,
        code,
        message:
          (typeof body.message === "string" && body.message) ||
          (typeof body.error === "string" && body.error) ||
          `Registration failed with status ${response.status}.`,
        fieldErrors: body.fieldErrors || undefined,
      };
    }

    const data = body.data ?? body;
    return {
      success: true,
      mode: "live",
      message:
        (typeof body.message === "string" && body.message) ||
        "Registration confirmed!",
      data: {
        fullName: String(data.fullName ?? payload.fullName),
        studentNumber: String(data.studentNumber ?? payload.studentNumber),
        email: String(data.collegeEmail ?? data.email ?? payload.email),
        phone: String(data.phone ?? payload.phone),
        branch: String(data.branch ?? payload.branch),
        year: NIMBUS_ELIGIBLE_YEAR,
        section: String(data.section ?? payload.section),
        teamName: String(data.teamName ?? payload.teamName ?? ""),
        motivation: String(data.motivation ?? payload.motivation),
        passId: String(
          data.passId ?? data.id ?? generatePassId(payload.studentNumber),
        ),
        registeredAt: String(data.registeredAt ?? new Date().toISOString()),
        status:
          data.status === "PENDING_VERIFICATION"
            ? "PENDING_VERIFICATION"
            : "CONFIRMED",
        eventCode: String(data.eventCode ?? NIMBUS_EVENT.eventCode),
      },
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        success: false,
        code: "TIMEOUT",
        message: "Server took too long to respond. Please try again.",
      };
    }
    return {
      success: false,
      code: "NETWORK_ERROR",
      message:
        "Unable to reach the registration server. Check your connection or API URL.",
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function submitRegistration(values) {
  const fullName = String(values.fullName || "")
    .trim()
    .replace(/\s+/g, " ");
  const studentNumber = normalizeStudentNumber(values.studentNumber);
  const generatedEmail = createCollegeEmail(fullName, studentNumber);
  const payload = {
    fullName,
    studentNumber,
    email: String(values.email || generatedEmail)
      .trim()
      .toLowerCase(),
    phone: normalizePhone(values.phone),
    branch: String(values.branch || "").trim(),
    year: NIMBUS_ELIGIBLE_YEAR,
    section: String(values.section || "")
      .trim()
      .toUpperCase(),
    teamName: values.teamName?.trim() || "",
    motivation: String(values.motivation || "")
      .trim()
      .replace(/\s+/g, " "),
  };

  const validation = validateRegistration(payload);
  if (!validation.isValid) {
    return {
      success: false,
      code: "VALIDATION_ERROR",
      message: "Please fix the highlighted fields before submitting.",
      fieldErrors: validation.errors,
    };
  }

  return isMockMode()
    ? submitMockRegistration(payload)
    : submitLiveRegistration(payload);
}
