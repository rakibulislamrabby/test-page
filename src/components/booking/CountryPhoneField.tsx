"use client";

import { useMemo, useState } from "react";
import PhoneInput, { type CountryData } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import {
  formatCountryPhone,
  nationalSlotCount,
  phoneMask,
  trimNationalDigits,
} from "@/lib/booking/phone-standard";

function isCountry(data: CountryData | Record<string, never>): data is CountryData {
  return "dialCode" in data;
}

/**
 * Phone field whose dial code and mask follow the country chosen in the
 * existing country menu. The library's own country list stays closed.
 */
export function CountryPhoneField({
  id,
  country,
  invalid,
  describedBy,
  onChange,
}: {
  id: string;
  /** ISO 3166-1 alpha-2 from the country field. Empty until one is chosen. */
  country: string;
  invalid?: boolean;
  describedBy?: string;
  onChange: (value: string) => void;
}) {
  const [digits, setDigits] = useState("");
  const [digitsCountry, setDigitsCountry] = useState(country);
  if (digitsCountry !== country) {
    setDigitsCountry(country);
    setDigits("");
  }
  const iso = country.toLowerCase();
  const slots = nationalSlotCount(country);
  const masks = useMemo(() => ({ [iso]: phoneMask(country) }), [iso, country]);

  if (!country) {
    return (
      <input
        id={id}
        name="phone"
        type="tel"
        disabled
        value=""
        autoComplete="tel"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      />
    );
  }

  return (
    <PhoneInput
      key={country}
      country={iso}
      value={digits}
      masks={masks}
      enableLongNumbers={false}
      disableDropdown
      countryCodeEditable={false}
      disableCountryGuess
      specialLabel=""
      placeholder=""
      containerClass="v2-sched__phone"
      inputProps={{
        id,
        name: "phone",
        required: true,
        autoComplete: "tel",
        inputMode: "numeric",
        "aria-invalid": invalid || undefined,
        "aria-describedby": describedBy,
      }}
      onMount={(_value, data) => {
        if (isCountry(data)) setDigits(data.dialCode);
        onChange("");
      }}
      onChange={(value, data) => {
        const dial = isCountry(data) ? data.dialCode : "";
        const raw = value.replace(/\D/g, "");
        const national = dial && raw.startsWith(dial) ? raw.slice(dial.length) : raw;
        const kept = trimNationalDigits(country, national).slice(0, slots);
        setDigits(dial + kept);
        onChange(formatCountryPhone(dial, kept, country));
      }}
    />
  );
}
