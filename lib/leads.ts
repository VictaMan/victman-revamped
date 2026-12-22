import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js";
import {
  partnerCaptureOptions,
  partnerDevices,
  pilotDataTypes,
  pilotTimelines,
  pilotVolumes,
} from "@/lib/forms";

export type FormFieldErrors = Record<string, string>;
export type FormFields = Record<string, string | string[]>;

export type FormState = {
  success: boolean;
  formError?: string;
  errors?: FormFieldErrors;
  fields?: FormFields;
  stamp?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ERROR = "Enter a valid phone number for the selected country.";

export const LEADS_API_URL =
  process.env.NEXT_PUBLIC_LEADS_API_URL?.trim() ||
  "https://portal-bd-prod.earlyjobs.ai/api/public/blog-leads";

function str(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function fieldsFromFormData(
  formData: FormData,
  keys: string[],
  multiKeys: string[] = [],
): FormFields {
  const fields: FormFields = {};
  for (const key of keys) {
    fields[key] = str(formData, key);
  }
  for (const key of multiKeys) {
    fields[key] = formData
      .getAll(key)
      .filter((v): v is string => typeof v === "string")
      .map((v) => v.trim())
      .filter(Boolean);
  }
  for (const [key, value] of formData.entries()) {
    if (value === "on" && !(key in fields)) {
      fields[key] = "on";
    }
  }
  return fields;
}

function splitPhone(e164: string): { phoneCode: string; phone: string } {
  if (!e164) return { phoneCode: "", phone: "" };
  try {
    const parsed = parsePhoneNumber(e164);
    if (!parsed) return { phoneCode: "", phone: e164 };
    return {
      phoneCode: `+${parsed.countryCallingCode}`,
      phone: parsed.nationalNumber,
    };
  } catch {
    return { phoneCode: "", phone: e164 };
  }
}

type LeadPayload = {
  name: string;
  phoneCode: string;
  phone: string;
  email: string;
  slug: string;
  intent: string;
  origin: "victaman";
  meta: Record<string, string | string[]>;
};

function pilotPayload(fields: FormFields): LeadPayload {
  const name = typeof fields.fullName === "string" ? fields.fullName : "";
  const email = typeof fields.email === "string" ? fields.email : "";
  const phoneRaw = typeof fields.phone === "string" ? fields.phone : "";
  const { phoneCode, phone } = splitPhone(phoneRaw);
  return {
    name,
    phoneCode,
    phone,
    email,
    slug: "request-data",
    intent: "request-data",
    origin: "victaman",
    meta: {
      company: fields.company ?? "",
      dataType: fields.dataType ?? "",
      volume: fields.volume ?? "",
      timeline: fields.timeline ?? "",
      about: fields.about ?? "",
    },
  };
}

function partnerPayload(fields: FormFields): LeadPayload {
  const name = typeof fields.fullName === "string" ? fields.fullName : "";
  const email = typeof fields.email === "string" ? fields.email : "";
  const phoneRaw = typeof fields.phone === "string" ? fields.phone : "";
  const { phoneCode, phone } = splitPhone(phoneRaw);
  return {
    name,
    phoneCode,
    phone,
    email,
    slug: "collection-partners",
    intent: "collection-partners",
    origin: "victaman",
    meta: {
      city: fields.city ?? "",
      languages: fields.languages ?? "",
      capture: fields.capture ?? [],
      device: fields.device ?? "",
    },
  };
}

async function postLead(payload: LeadPayload): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    if (process.env.NODE_ENV !== "production") {
      console.info("[victaman] posting lead →", LEADS_API_URL, payload);
    }
    const res = await fetch(LEADS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (process.env.NODE_ENV !== "production") {
      console.info("[victaman] lead response", res.status, res.ok);
    }
    return res.ok;
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[victaman] lead post failed", err);
    }
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function submitPilotLead(formData: FormData): Promise<FormState> {
  const fieldKeys = [
    "fullName",
    "email",
    "phone",
    "company",
    "dataType",
    "volume",
    "timeline",
    "about",
    "contactConsent",
  ];
  const fields = fieldsFromFormData(formData, fieldKeys);

  const errors: FormFieldErrors = {};
  const fullName = str(formData, "fullName");
  const email = str(formData, "email");
  const phone = str(formData, "phone");
  const company = str(formData, "company");
  const dataType = str(formData, "dataType");
  const volume = str(formData, "volume");
  const timeline = str(formData, "timeline");
  const about = str(formData, "about");
  const contactConsent = formData.get("contactConsent");

  if (!fullName) errors.fullName = "Enter your full name.";
  if (!email) errors.email = "Enter your work email.";
  else if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (phone && !isValidPhoneNumber(phone)) {
    errors.phone = PHONE_ERROR;
  }
  if (!company) errors.company = "Enter your company.";
  if (!dataType) errors.dataType = "Select a data type.";
  else if (!(pilotDataTypes as readonly string[]).includes(dataType)) {
    errors.dataType = "Select a valid data type.";
  }
  if (volume && !(pilotVolumes as readonly string[]).includes(volume)) {
    errors.volume = "Select a valid volume.";
  }
  if (timeline && !(pilotTimelines as readonly string[]).includes(timeline)) {
    errors.timeline = "Select a valid timeline.";
  }
  if (!about) errors.about = "Tell us about the data you need.";
  else if (about.length < 20) errors.about = "Please write at least 20 characters.";
  if (contactConsent !== "on") {
    errors.contactConsent = "Please confirm we may contact you about this request.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors, fields, stamp: new Date().toISOString() };
  }

  const delivered = await postLead(
    pilotPayload({
      fullName,
      email,
      phone,
      company,
      dataType,
      volume,
      timeline,
      about,
      contactConsent: "yes",
    }),
  );

  if (!delivered) {
    return {
      success: false,
      formError: "Something went wrong, please email hello@victaman.com",
      fields,
      stamp: new Date().toISOString(),
    };
  }

  return { success: true };
}

export async function submitPartnerLead(formData: FormData): Promise<FormState> {
  const fieldKeys = [
    "fullName",
    "phone",
    "email",
    "city",
    "languages",
    "device",
    "contactConsent",
  ];
  const fields = fieldsFromFormData(formData, fieldKeys, ["capture"]);

  const errors: FormFieldErrors = {};
  const fullName = str(formData, "fullName");
  const phone = str(formData, "phone");
  const email = str(formData, "email");
  const city = str(formData, "city");
  const languages = str(formData, "languages");
  const device = str(formData, "device");
  const capture = formData
    .getAll("capture")
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim())
    .filter(Boolean);
  const contactConsent = formData.get("contactConsent");

  if (!fullName) errors.fullName = "Enter your full name.";
  if (!phone) errors.phone = "Enter your phone or WhatsApp number.";
  else if (!isValidPhoneNumber(phone)) {
    errors.phone = PHONE_ERROR;
  }
  if (email && !EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (!city) errors.city = "Enter your city.";
  if (!languages) errors.languages = "Tell us which languages you speak.";
  if (device && !(partnerDevices as readonly string[]).includes(device)) {
    errors.device = "Select a valid device.";
  }
  for (const item of capture) {
    if (!(partnerCaptureOptions as readonly string[]).includes(item)) {
      errors.capture = "Select valid capture options.";
      break;
    }
  }
  if (contactConsent !== "on") {
    errors.contactConsent = "Please agree to be contacted about collection work.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors, fields, stamp: new Date().toISOString() };
  }

  const delivered = await postLead(
    partnerPayload({
      fullName,
      phone,
      email,
      city,
      languages,
      capture,
      device,
      contactConsent: "yes",
    }),
  );

  if (!delivered) {
    return {
      success: false,
      formError: "Something went wrong, please email hello@victaman.com",
      fields,
      stamp: new Date().toISOString(),
    };
  }

  return { success: true };
}
