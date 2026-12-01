import { BD, EU, ID, IN, MY, SG, TH, TW, VN } from "country-flag-icons/react/3x2";

const flags = { BD, EU, ID, IN, MY, SG, TH, TW, VN } as const;

export type CountryCode = keyof typeof flags;

export function CountryFlags({ codes }: { codes: readonly CountryCode[] }) {
  return (
    <span className="v2-co-flags" aria-hidden="true">
      {codes.map((code) => {
        const Flag = flags[code];
        return <Flag key={code} />;
      })}
    </span>
  );
}
