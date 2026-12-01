import BD from "country-flag-icons/string/3x2/BD";
import EU from "country-flag-icons/string/3x2/EU";
import ID from "country-flag-icons/string/3x2/ID";
import IN from "country-flag-icons/string/3x2/IN";
import MY from "country-flag-icons/string/3x2/MY";
import SG from "country-flag-icons/string/3x2/SG";
import TH from "country-flag-icons/string/3x2/TH";
import TW from "country-flag-icons/string/3x2/TW";
import VN from "country-flag-icons/string/3x2/VN";

const FLAGS = { BD, EU, ID, IN, MY, SG, TH, TW, VN } as const;

export type CountryCode = keyof typeof FLAGS;

export function CountryFlags({ codes }: { codes: readonly CountryCode[] }) {
  return (
    <span className="company-location__flags" aria-hidden="true">
      {codes.map((code) => (
        <span
          key={code}
          className="company-location__flag"
          dangerouslySetInnerHTML={{ __html: FLAGS[code] }}
        />
      ))}
    </span>
  );
}
