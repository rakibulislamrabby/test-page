import { localize } from "@/content/i18n/localize";
import { overlaysFor } from "@/content/i18n/overlays";
import { routing, type Locale } from "@/i18n/routing";

export const linkedInJobsUrl = "https://www.linkedin.com/company/axiler/jobs/";

export const founder = {
  name: "Jubaer Al Nazi",
  role: "Founder & CEO",
  linkedIn: "https://www.linkedin.com/in/alnazi-h33t/",
  photo: "/images/jubaer.png",
  initials: "JA",
  bio: [
    "With a decade of experience in cybersecurity, Jubaer founded Axiler to pioneer the future of application security: proactive, automated defense that minimizes manual intervention.",
    "He has uncovered vulnerabilities across 500+ companies globally, including major technology firms such as Google, Facebook, Uber, and Yahoo. His research includes CVE-2023-23526, CVE-2023-27963, and CVE-2024-23204, and has been recognized in Forbes.",
    "Previously, he led security automation and penetration testing at Bitdefender and Axiata, and has shipped several open security projects for the community. In 2023 he started Axiler as an R&D garage in Singapore; the company was founded in 2025 with HQ in Singapore and a development team in Bangladesh.",
  ],
  highlights: [
    "10+ years in cybersecurity",
    "500+ companies assessed",
    "Forbes-recognized research",
    "Published CVE discoveries",
  ],
} as const;

export const offices = [
  {
    id: "singapore",
    city: "Singapore",
    label: "Headquarters & R&D",
    address: "111 Somerset Rd, TripleOne Somerset, Singapore 238164",
    mapsUrl: "https://maps.app.goo.gl/FnMze3rSmhXEv7Gx5",
  },
] as const;

export function getFounder(locale: Locale = routing.defaultLocale) {
  return localize(founder, locale, overlaysFor((o) => o.company?.founder));
}

export function getOffices(locale: Locale = routing.defaultLocale) {
  return localize(offices, locale, overlaysFor((o) => o.company?.offices));
}

export const aboutStats = [
  { value: "2023", label: "Garage R&D, Singapore" },
  { value: "2025", label: "Axiler founded" },
  { value: "20+", label: "Team in BD & SG" },
] as const;

export const ventureBackers = [
  {
    id: "divc",
    name: "DIVC",
    fullName: "Dekko ISHO Venture Capital",
    logo: "/images/divc.png",
    url: "https://www.di.vc/",
    logoWidth: 132,
    logoHeight: 56,
  },
] as const;
