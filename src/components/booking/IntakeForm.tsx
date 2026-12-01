"use client";

import { ArrowLeft, ArrowRight, CalendarCheck } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { BookingErrorResponse, BookingKind, CreateBookingResponse } from "@/lib/booking/types";
import {
  AUDIENCE_OPTIONS,
  DEVELOPER_OPTIONS,
  INTAKE_LIMITS,
  PRODUCT_OPTIONS,
  countryChoices,
  intakeFieldErrors,
  intakePageErrors,
  type IntakeInput,
} from "@/lib/booking/intake";
import { CountryPhoneField } from "./CountryPhoneField";
import { FieldSelect } from "./FieldSelect";
import type { BookingSchedulerStrings } from "./BookingScheduler";

export interface IntakeStrings {
  personalTitle: string;
  companyTitle: string;
  requirementsTitle: string;
  fullName: string;
  businessEmail: string;
  mobile: string;
  country: string;
  companyName: string;
  jobTitle: string;
  developers: string;
  devZero: string;
  dev101: string;
  audience: string;
  partner: string;
  endUser: string;
  products: string;
  productApplication: string;
  productCloud: string;
  productPlatform: string;
  expectations: string;
  expectationsPlaceholder: string;
  countrySearch: string;
  countrySearchEmpty: string;
  businessEmailError: string;
  thanksTitle: string;
  thanks: string;
}

const API_BASE =
  process.env.NEXT_PUBLIC_BOOKING_API_BASE?.replace(/\/$/, "") ||
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/booking`;
const API_ABSOLUTE = /^https?:\/\//i.test(API_BASE);

const PAGES = [
  { title: "personalTitle", ids: ["name", "email", "country", "phone"] },
  { title: "companyTitle", ids: ["company", "jobTitle", "developers"] },
  { title: "requirementsTitle", ids: ["audience", "products", "expectations"] },
] as const;

const WIDE = new Set(["developers", "audience", "products", "expectations"]);

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    ...(API_ABSOLUTE ? { credentials: "include" as const } : {}),
  });
  const body = (await response.json().catch(() => null)) as (T & Partial<BookingErrorResponse>) | null;
  if (!response.ok) {
    throw Object.assign(new Error(body?.message ?? `Request failed (${response.status})`), {
      code: body?.error,
      fields: body?.fields,
    });
  }
  return body as T;
}

function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

export function IntakeForm({
  kind,
  layout,
  locale,
  start,
  when,
  humanPass,
  strings,
  intake,
  minHeight,
  onBack,
  onVerifyExpired,
  onSlotTaken,
  onDone,
}: {
  kind: BookingKind;
  layout: string;
  locale: string;
  start: string;
  when: string;
  humanPass: string;
  strings: BookingSchedulerStrings;
  intake: IntakeStrings;
  minHeight?: number;
  onBack: () => void;
  onVerifyExpired: () => void;
  onSlotTaken: () => void;
  onDone: (result: CreateBookingResponse, email: string) => void;
}) {
  const [page, setPage] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const countries = useMemo(() => countryChoices(locale), [locale]);
  const isLastPage = page === PAGES.length - 1;

  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>(`[data-page="${page}"] :is(input, select, textarea)`)
      ?.focus({ preventScroll: true });
  }, [page]);

  const errorText = (id: string) => {
    const code = errors[id];
    if (!code) return null;
    if (code === "required") return strings.required;
    if (id === "email" && code === "business") return intake.businessEmailError;
    if (id === "email") return strings.invalidEmail;
    if (id === "phone") return strings.invalidPhone;
    if (id === "name") return strings.invalidName;
    if (id === "company") return strings.invalidCompany;
    if (id === "jobTitle") return strings.invalidJobTitle;
    return strings.invalidField;
  };

  function readForm(): IntakeInput & { start: string; website: string; humanPass: string; timeZone: string } {
    const data = new FormData(formRef.current ?? undefined);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    return {
      start,
      name: value("name"),
      email: value("email"),
      phone,
      website: value("website"),
      humanPass,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      answers: {
        country,
        company: value("company"),
        jobTitle: value("jobTitle"),
        developers: value("developers"),
        audience: value("audience"),
        products: value("products"),
        expectations: value("expectations"),
      },
    };
  }

  function showErrors(found: Record<string, string>) {
    setErrors(found);
    const firstPage = PAGES.findIndex((item) => item.ids.some((id) => found[id]));
    if (firstPage >= 0) setPage(firstPage);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const payload = readForm();
    setFormError(null);

    if (!isLastPage) {
      const found = intakePageErrors(payload, PAGES[page].ids);
      setErrors(found);
      if (!Object.keys(found).length) setPage(page + 1);
      return;
    }

    const found = intakeFieldErrors(payload);
    if (Object.keys(found).length) {
      showErrors(found);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const result = await fetchJson<CreateBookingResponse>(`/${kind}/appointments/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      onDone(result, payload.email);
    } catch (error) {
      const { code, fields, message } = error as Error & { code?: string; fields?: Record<string, string> };
      if (code === "slot_unavailable") {
        onSlotTaken();
        return;
      }
      if (code === "captcha_failed") {
        onVerifyExpired();
        return;
      }
      if (fields) showErrors(fields);
      setFormError(code === "invalid_request" || code === "rate_limited" ? message : strings.submitError);
    } finally {
      setSubmitting(false);
    }
  }

  const labelText = (text: string) => (
    <span>
      {text}
      <b aria-hidden="true"> *</b>
    </span>
  );

  const fieldError = (id: string, message: string | null) =>
    message ? (
      <small id={`${kind}-${id}-error`} className="v2-sched__error">
        {message}
      </small>
    ) : null;

  const controlProps = (id: string, message: string | null) => ({
    id: `${kind}-${id}`,
    name: id,
    required: true,
    "aria-invalid": Boolean(message) || undefined,
    "aria-describedby": message ? `${kind}-${id}-error` : undefined,
  });

  const textField = (id: "name" | "email" | "company" | "jobTitle", label: string, extra: Record<string, string | number | undefined>) => {
    const message = errorText(id);
    return (
      <label key={id} className={`v2-sched__field${WIDE.has(id) ? " is-wide" : ""}`} htmlFor={`${kind}-${id}`}>
        {labelText(label)}
        <input {...controlProps(id, message)} {...extra} />
        {fieldError(id, message)}
      </label>
    );
  };

  const selectField = (
    id: "country" | "developers" | "audience" | "products",
    label: string,
    options: readonly { value: string; label: string }[],
  ) => {
    const message = errorText(id);
    return (
      <div key={id} className={`v2-sched__field${WIDE.has(id) ? " is-wide" : ""}`}>
        <label htmlFor={`${kind}-${id}`}>{labelText(label)}</label>
        <FieldSelect
          id={`${kind}-${id}`}
          name={id}
          options={options}
          placeholder={strings.selectOption}
          required
          invalid={Boolean(message)}
          describedBy={message ? `${kind}-${id}-error` : undefined}
          searchable={id === "country"}
          searchPlaceholder={intake.countrySearch}
          searchEmpty={intake.countrySearchEmpty}
          onChange={id === "country" ? (code) => { setCountry(code); setPhone(""); } : undefined}
        />
        {fieldError(id, message)}
      </div>
    );
  };

  const developerLabels: Record<(typeof DEVELOPER_OPTIONS)[number], string> = {
    Zero: intake.devZero,
    "1–30": "1–30",
    "31–100": "31–100",
    "101 and above": intake.dev101,
  };
  const audienceLabels: Record<(typeof AUDIENCE_OPTIONS)[number], string> = {
    Partner: intake.partner,
    "End User": intake.endUser,
  };
  const productLabels: Record<(typeof PRODUCT_OPTIONS)[number], string> = {
    "Application Protection": intake.productApplication,
    "Cloud Compliance & Security": intake.productCloud,
    "Cloud-Native Security Platform": intake.productPlatform,
  };

  const fields: Record<string, ReactNode> = {
    name: textField("name", intake.fullName, {
      type: "text",
      autoComplete: "name",
      maxLength: INTAKE_LIMITS.name.max,
    }),
    email: textField("email", intake.businessEmail, {
      type: "email",
      autoComplete: "email",
      maxLength: INTAKE_LIMITS.email.max,
    }),
    phone: (() => {
      const message = errorText("phone");
      return (
        <div key="phone" className="v2-sched__field">
          <label htmlFor={`${kind}-phone`}>{labelText(intake.mobile)}</label>
          <CountryPhoneField
            id={`${kind}-phone`}
            country={country}
            invalid={Boolean(message)}
            describedBy={message ? `${kind}-phone-error` : undefined}
            onChange={setPhone}
          />
          {fieldError("phone", message)}
        </div>
      );
    })(),
    country: selectField("country", intake.country, countries),
    company: textField("company", intake.companyName, {
      type: "text",
      autoComplete: "organization",
      maxLength: INTAKE_LIMITS.company.max,
    }),
    jobTitle: textField("jobTitle", intake.jobTitle, {
      type: "text",
      autoComplete: "organization-title",
      maxLength: INTAKE_LIMITS.jobTitle.max,
    }),
    developers: selectField(
      "developers",
      intake.developers,
      DEVELOPER_OPTIONS.map((value) => ({ value, label: developerLabels[value] })),
    ),
    audience: selectField(
      "audience",
      intake.audience,
      AUDIENCE_OPTIONS.map((value) => ({ value, label: audienceLabels[value] })),
    ),
    products: selectField(
      "products",
      intake.products,
      PRODUCT_OPTIONS.map((value) => ({ value, label: productLabels[value] })),
    ),
    expectations: (() => {
      const message = errorText("expectations");
      return (
        <label key="expectations" className="v2-sched__field is-wide" htmlFor={`${kind}-expectations`}>
          {labelText(intake.expectations)}
          <textarea
            {...controlProps("expectations", message)}
            rows={4}
            maxLength={INTAKE_LIMITS.expectations.max}
            placeholder={intake.expectationsPlaceholder}
          />
          {fieldError("expectations", message)}
        </label>
      );
    })(),
  };

  return (
    <form
      ref={formRef}
      className={`v2-sched v2-sched--${layout} is-details`}
      style={minHeight ? { minHeight } : undefined}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="v2-sched__summary">
        <CalendarCheck size={18} strokeWidth={1.75} aria-hidden="true" />
        <strong>{when}</strong>
        <button type="button" className="v2-sched__link" onClick={onBack}>
          <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
          {strings.changeTime}
        </button>
      </div>

      <div className="v2-sched__form-head">
        <h3 className="v2-sched__form-title">{intake[PAGES[page].title]}</h3>
        <span className="v2-sched__step" aria-live="polite">
          {fill(strings.stepOf, { current: String(page + 1), total: String(PAGES.length) })}
        </span>
      </div>
      <div className="v2-sched__progress" aria-hidden="true">
        <span style={{ width: `${((page + 1) / PAGES.length) * 100}%` }} />
      </div>

      {PAGES.map((item, index) => (
        <div key={item.title} className="v2-sched__fields" data-page={index} hidden={index !== page}>
          {item.ids.map((id) => fields[id])}
        </div>
      ))}

      <label className="v2-sched__trap" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="v2-sched__form-foot">
        {formError ? (
          <p className="v2-sched__form-error" role="alert">
            {formError}
          </p>
        ) : null}
        <div className="v2-sched__form-actions">
          {page > 0 ? (
            <button type="button" className="v2-sched__secondary" onClick={() => setPage(page - 1)}>
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              {strings.back}
            </button>
          ) : null}
          <button type="submit" className="v2-sched__confirm" disabled={submitting}>
            <span>{isLastPage ? (submitting ? strings.submitting : strings.submit) : strings.next}</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
