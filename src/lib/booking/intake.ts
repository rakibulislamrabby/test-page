import { isStandardMobile } from "./phone-standard";

/** ISO 3166-1 alpha-2 codes visitors can pick. Uninhabited territories are omitted. */
const REGION_CODES = `
  AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ
  BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ
  CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ
  DE DJ DK DM DO DZ EC EE EG EH ER ES ET
  FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY
  HK HN HR HT HU ID IE IL IM IN IO IQ IR IS IT
  JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ
  LA LB LC LI LK LR LS LT LU LV LY
  MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ
  NA NC NE NF NG NI NL NO NP NR NU NZ OM
  PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA
  RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ
  TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ
  UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW
`
  .trim()
  .split(/\s+/);

const englishRegions = new Intl.DisplayNames(["en"], { type: "region" });

export const COUNTRY_CODES: readonly string[] = REGION_CODES.filter((code) => {
  const name = englishRegions.of(code);
  return Boolean(name && name !== code);
});

const COUNTRY_SET = new Set(COUNTRY_CODES);

export function isCountryCode(code: string) {
  return COUNTRY_SET.has(code);
}

export function countryName(code: string) {
  return englishRegions.of(code) ?? code;
}

export function countryChoices(locale: string) {
  const local = new Intl.DisplayNames([locale, "en"], { type: "region" });
  return COUNTRY_CODES.map((code) => ({ value: code, label: local.of(code) ?? countryName(code) })).sort((a, b) =>
    a.label.localeCompare(b.label, locale),
  );
}

export const DEVELOPER_OPTIONS = ["Zero", "1–30", "31–100", "101 and above"] as const;
export const AUDIENCE_OPTIONS = ["Partner", "End User"] as const;

export const PRODUCT_OPTIONS = [
  "Application Protection",
  "Cloud Compliance & Security",
  "Cloud-Native Security Platform",
] as const;

export const INTAKE_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  phoneDigits: { min: 8, max: 15 },
  company: { min: 2, max: 50 },
  jobTitle: { min: 2, max: 50 },
  expectations: { max: 1000 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Optional leading +, then digits with common phone separators. */
const PHONE_FORMAT_RE = /^\+?[\d\s().-]+$/;
/** Letters, spaces, apostrophe, hyphen, period — person names. */
const NAME_RE = /^[\p{L}][\p{L}\s'.-]*$/u;
/** Letters, numbers, spaces, and & . , - . Must include a letter, so a number-only name is rejected. */
const COMPANY_RE = /^[\p{L}\p{N}][\p{L}\p{N}\s&.,-]*$/u;
/** Letters and spaces only. */
const JOB_TITLE_RE = /^[\p{L}][\p{L}\s]*$/u;

function letterCount(value: string) {
  return (value.match(/\p{L}/gu) ?? []).length;
}

function phoneDigits(value: string) {
  return value.replace(/\D/g, "");
}

/** Country mobile length when a country is given; otherwise 8–15 digits. */
export function isValidPhone(phone: string, country?: string) {
  const trimmed = phone.trim();
  if (!trimmed || !PHONE_FORMAT_RE.test(trimmed)) return false;
  if (country && isCountryCode(country)) return isStandardMobile(trimmed, country);
  const digits = phoneDigits(trimmed);
  return digits.length >= INTAKE_LIMITS.phoneDigits.min && digits.length <= INTAKE_LIMITS.phoneDigits.max;
}

export function isValidPersonName(name: string) {
  const trimmed = name.trim();
  if (trimmed.length < INTAKE_LIMITS.name.min || trimmed.length > INTAKE_LIMITS.name.max) return false;
  if (!NAME_RE.test(trimmed)) return false;
  return letterCount(trimmed) >= 2;
}

function isValidCompanyName(value: string) {
  const trimmed = value.trim();
  if (trimmed.length < INTAKE_LIMITS.company.min || trimmed.length > INTAKE_LIMITS.company.max) return false;
  if (!COMPANY_RE.test(trimmed)) return false;
  return letterCount(trimmed) >= 1;
}

function isValidJobTitle(value: string) {
  const trimmed = value.trim();
  if (trimmed.length < INTAKE_LIMITS.jobTitle.min || trimmed.length > INTAKE_LIMITS.jobTitle.max) return false;
  if (!JOB_TITLE_RE.test(trimmed)) return false;
  return letterCount(trimmed) >= 1;
}

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "ymail.com",
  "rocketmail.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "pm.me",
  "gmx.com",
  "gmx.net",
  "mail.com",
  "yandex.com",
  "yandex.ru",
  "qq.com",
  "163.com",
  "126.com",
  "yeah.net",
  "sina.com",
  "naver.com",
  "daum.net",
  "hanmail.net",
  "rediffmail.com",
]);

const CONSUMER_HOSTS = new Set([
  "gmail",
  "googlemail",
  "yahoo",
  "ymail",
  "rocketmail",
  "hotmail",
  "outlook",
  "live",
  "msn",
]);

/** True for consumer mailboxes such as gmail.com or yahoo.co.uk. */
export function isFreeEmail(email: string) {
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  if (!domain.includes(".")) return false;
  if (FREE_EMAIL_DOMAINS.has(domain)) return true;
  const [head, ...rest] = domain.split(".");
  if (!CONSUMER_HOSTS.has(head)) return false;
  return /^(com|net|org|me|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(rest.join("."));
}

export interface IntakeInput {
  name: string;
  email: string;
  phone: string;
  answers: Record<string, string>;
}

function includesOption<T extends string>(options: readonly T[], value: string): value is T {
  return (options as readonly string[]).includes(value);
}

/** Field id → "required" | "invalid" | "business". */
export function intakeFieldErrors(input: IntakeInput): Record<string, string> {
  const fields: Record<string, string> = {};
  const answers = input.answers;
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const company = (answers.company ?? "").trim();
  const jobTitle = (answers.jobTitle ?? "").trim();
  const expectations = (answers.expectations ?? "").trim();

  if (!name) fields.name = "required";
  else if (!isValidPersonName(name)) fields.name = "invalid";

  if (!email) fields.email = "required";
  else if (email.length > INTAKE_LIMITS.email.max || !EMAIL_RE.test(email)) fields.email = "invalid";
  else if (isFreeEmail(email)) fields.email = "business";

  if (!phone) fields.phone = "required";
  else if (!isValidPhone(phone, answers.country)) fields.phone = "invalid";

  if (!answers.country) fields.country = "required";
  else if (!isCountryCode(answers.country)) fields.country = "invalid";

  if (!company) fields.company = "required";
  else if (!isValidCompanyName(company)) fields.company = "invalid";

  if (!jobTitle) fields.jobTitle = "required";
  else if (!isValidJobTitle(jobTitle)) fields.jobTitle = "invalid";

  if (!answers.developers) fields.developers = "required";
  else if (!includesOption(DEVELOPER_OPTIONS, answers.developers)) fields.developers = "invalid";
  if (!answers.audience) fields.audience = "required";
  else if (!includesOption(AUDIENCE_OPTIONS, answers.audience)) fields.audience = "invalid";

  if (!answers.products) fields.products = "required";
  else if (!includesOption(PRODUCT_OPTIONS, answers.products)) fields.products = "invalid";

  if (!expectations) fields.expectations = "required";
  else if (expectations.length > INTAKE_LIMITS.expectations.max) fields.expectations = "invalid";
  return fields;
}

export function intakePageErrors(input: IntakeInput, ids: readonly string[]) {
  const all = intakeFieldErrors(input);
  return Object.fromEntries(ids.filter((id) => all[id]).map((id) => [id, all[id]]));
}

/** Labels must match the custom questions on the Bookings service. The dashboard only shows those. */
const INTAKE_BOOKING_FIELDS: { label: string; value: (answers: Record<string, string>) => string }[] = [
  { label: "Country", value: (answers) => countryName(answers.country ?? "") },
  { label: "Company Name", value: (answers) => answers.company ?? "" },
  { label: "Designation / Job Title", value: (answers) => answers.jobTitle ?? "" },
  { label: "Number of Software Developers in Your Organization", value: (answers) => answers.developers ?? "" },
  { label: "Are You a Partner or an End User?", value: (answers) => answers.audience ?? "" },
  { label: "Which Axiler product are you most interested in?", value: (answers) => answers.products ?? "" },
  { label: "What Are Your Expectations for Our Call?", value: (answers) => answers.expectations ?? "" },
];

/** Answer for a Bookings custom question, matched on its label. Empty when this question is not one of ours. */
export function intakeValueForQuestion(label: string, answers: Record<string, string>) {
  const field = INTAKE_BOOKING_FIELDS.find((item) => item.label.toLowerCase() === label.trim().toLowerCase());
  return field ? field.value(answers).trim() : "";
}

/** Plain-text summary stored on the Bookings appointment for the team. */
export function formatIntakeNotes(answers: Record<string, string>) {
  return INTAKE_BOOKING_FIELDS.map((field) => `${field.label}: ${field.value(answers)}`)
    .join("\n")
    .slice(0, 2000);
}
