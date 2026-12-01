import { SHOW_MCP_SECURITY } from "@/content/flags";
import type { ResolveOverlay } from "../types";

export const resolve: ResolveOverlay = {
  resolveCapabilities: [
    {
      title: "Pengambilan data pengimbas pihak ketiga",
      description: "Sambungkan Snyk, Semgrep, Checkmarx dan lebih 30 alat tanpa perlu menggantikan sistem sedia ada",
    },
    {
      title: "Korelasi merentas alat",
      description: "Gabungkan output ejen Athena dengan penemuan luaran dalam satu paparan berkorelasi",
    },
    {
      title: "Pengesahan wajaran aset",
      description:
        "Resolve mencadangkan wajaran berdasarkan konteks pendedahan. Pasukan anda mengesahkannya atau menetapkan wajaran sendiri.",
    },
    {
      title: "Keutamaan berasaskan konteks",
      description: "Susun mengikut kebolehekploitan, kebolehcapaian, wajaran aset yang disahkan dan impak perniagaan",
    },
    {
      title: "Kelulusan manusia dalam gelung",
      description: "Salurkan konteks bersama melalui kelulusan sebelum pembaikan dilancarkan ke production",
    },
  ],
  workflowSteps: [
    {
      title: "Sambung",
      description:
        "Sambungkan modul agentik Athena atau pengimbas sedia ada anda. Bawa penemuannya ke dalam Resolve tanpa menggantikan alat anda.",
    },
    {
      title: "Ejen menyegerak",
      description: "Ejen SAST, DAST, WAF, API dan cloud berkongsi konteks secara masa nyata pada penemuan yang sama.",
    },
    {
      title: "Lulus dan susun",
      description: "Resolve mengorelasikan segalanya, mengesahkan wajaran aset dan membina satu baris gilir berperingkat.",
    },
    {
      title: "Pemulihan",
      description: "Salurkan pembaikan dengan konteks penuh merentas modul. Ejen menguji semula sehingga risiko hilang.",
    },
  ],
  athenaModuleGroups: [
    {
      title: "Runtime & kod",
      description:
        "Semakan kod shift-left, pengujian aplikasi dan OS dinamik, serta perlindungan WAF langsung yang berkongsi konteks ke hiliran.",
    },
    {
      title: "Pendedahan",
      description: SHOW_MCP_SECURITY
        ? "Keterlihatan postur API, MCP dan cloud yang menyalurkan data ke baris gilir berperingkat yang sama dengan ejen kod dan runtime anda."
        : "Keterlihatan postur API dan cloud yang menyalurkan data ke baris gilir berperingkat yang sama dengan ejen kod dan runtime anda.",
    },
  ],
};
