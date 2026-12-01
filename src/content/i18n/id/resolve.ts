import { SHOW_MCP_SECURITY } from "@/content/flags";
import type { ResolveOverlay } from "../types";

export const resolve: ResolveOverlay = {
  resolveCapabilities: [
    {
      title: "Penyerapan pemindai pihak ketiga",
      description: "Hubungkan Snyk, Semgrep, Checkmarx, dan 30+ alat tanpa harus mengganti sistem",
    },
    {
      title: "Korelasi lintas alat",
      description: "Gabungkan output agen Athena dengan temuan eksternal ke dalam satu tampilan terkorelasi",
    },
    {
      title: "Verifikasi bobot aset",
      description:
        "Resolve menyarankan bobot dari konteks eksposur. Tim Anda mengonfirmasi keabsahannya atau menetapkan bobot sendiri.",
    },
    {
      title: "Prioritisasi sadar konteks",
      description:
        "Peringkat berdasarkan eksploitabilitas, keterjangkauan, bobot aset terverifikasi, dan dampak bisnis",
    },
    {
      title: "Persetujuan human-in-the-loop",
      description: "Arahkan konteks bersama melalui persetujuan sebelum perbaikan dirilis ke produksi",
    },
  ],
  workflowSteps: [
    {
      title: "Hubungkan",
      description:
        "Hubungkan modul agentik Athena atau pemindai yang sudah Anda miliki. Bawa temuannya ke Resolve tanpa mengganti alat Anda.",
    },
    {
      title: "Agen tersinkron",
      description: "Agen SAST, DAST, WAF, API, dan cloud berbagi konteks secara real time pada temuan yang sama.",
    },
    {
      title: "Setujui dan peringkatkan",
      description:
        "Resolve mengorelasikan semuanya, memverifikasi bobot aset, dan membangun satu antrean berperingkat.",
    },
    {
      title: "Remediasi",
      description:
        "Arahkan perbaikan dengan konteks lintas modul yang lengkap. Agen menguji ulang hingga risikonya hilang.",
    },
  ],
  athenaModuleGroups: [
    {
      title: "Runtime & kode",
      description:
        "Tinjauan kode shift-left, pengujian aplikasi dan OS dinamis, serta perlindungan WAF langsung yang berbagi konteks ke hilir.",
    },
    {
      title: "Eksposur",
      description: SHOW_MCP_SECURITY
        ? "Visibilitas postur API, MCP, dan cloud yang masuk ke antrean berperingkat yang sama dengan agen kode dan runtime Anda."
        : "Visibilitas postur API dan cloud yang masuk ke antrean berperingkat yang sama dengan agen kode dan runtime Anda.",
    },
  ],
};
