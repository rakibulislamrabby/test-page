"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

/** Saved on the server, then the PDF downloads. */
export type ReportDownloadRequest = {
  slug: string;
  firstName: string;
  lastName: string;
  email: string;
};

function reportDownloadUrl() {
  const base = process.env.NEXT_PUBLIC_BOOKING_API_BASE?.replace(/\/$/, "") ?? "";
  const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base || prefix}/api/reports/download/`;
}

export function ReportDownloadForm({
  slug,
  pdf,
  pdfName,
}: {
  slug: string;
  pdf: string;
  pdfName: string;
}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [started, setStarted] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload: ReportDownloadRequest = {
      slug,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
    };

    if (payload.firstName.length < 2) {
      setStarted(false);
      setError("Enter your first name.");
      return;
    }
    if (payload.lastName.length < 2) {
      setStarted(false);
      setError("Enter your last name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setStarted(false);
      setError("Enter a valid email.");
      return;
    }

    setError(null);
    setStarted(false);
    setPending(true);

    try {
      const response = await fetch(reportDownloadUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { message?: string } | null;
        setError(body?.message ?? "Could not send your request. Please try again.");
        return;
      }
    } catch {
      setError("Could not send your request. Please try again.");
      return;
    } finally {
      setPending(false);
    }

    setStarted(true);
    const link = document.createElement("a");
    link.href = pdf;
    link.download = pdfName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <form className="v2-report-gate" onSubmit={onSubmit} noValidate>
      <div className="v2-report-gate__names">
        <label>
          First name*
          <input
            name="given-name"
            autoComplete="given-name"
            value={firstName}
            onChange={(event) => {
              setFirstName(event.target.value);
              setStarted(false);
              setError(null);
            }}
          />
        </label>
        <label>
          Last name*
          <input
            name="family-name"
            autoComplete="family-name"
            value={lastName}
            onChange={(event) => {
              setLastName(event.target.value);
              setStarted(false);
              setError(null);
            }}
          />
        </label>
      </div>
      <label>
        Email*
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setStarted(false);
            setError(null);
          }}
        />
      </label>
      <p className="v2-report-gate__consent">
        I consent to receiving marketing communications based on Axiler’s{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
      <button type="submit" className="v2-report-gate__btn" disabled={pending}>
        {pending ? "Sending…" : "Download Now"}
      </button>
      {error ? (
        <p className="v2-report-gate__note is-error" role="alert">
          {error}
        </p>
      ) : null}
      {started ? (
        <p className="v2-report-gate__note" role="status">
          {pdfName} is downloading.
        </p>
      ) : null}
    </form>
  );
}
