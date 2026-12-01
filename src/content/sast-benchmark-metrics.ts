/** Agentic Code Analysis benchmark numbers (home landing + product page stats). */
export type SastBenchmarkMetric = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
};

export const sastBenchmarkMetrics: SastBenchmarkMetric[] = [
  { value: 14, label: "Benchmark apps tested" },
  { value: 558, label: "Code flaws surfaced in code review" },
  { value: 4, prefix: "<", suffix: "m", label: "Code review scan time" },
  { value: 5, label: "SAST scan types per app" },
];

export const sastBenchmarkMetricsSource =
  "Agentic Code Analysis testing across DVWA, WebGoat, DVWS-Node, and 11 other benchmark repos.";

export function formatSastBenchmarkStatValue(metric: SastBenchmarkMetric) {
  return `${metric.prefix ?? ""}${metric.value}${metric.suffix ?? ""}`;
}
