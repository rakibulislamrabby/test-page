import "./HomeMetrics.css";

/** Suite highlights for the Features page — not SAST benchmark numbers. */
const metrics = [
  { value: "5 agents", label: "WAF, SAST, DAST, API, cloud" },
  { value: "Resolve", label: "Cross-context triage" },
  { value: "1 queue", label: "Ranked remediation" },
  { value: "HITL", label: "Human approval before fix" },
] as const;

export type HomeMetric = { value: string; label: string };

export function HomeMetrics({ items = metrics }: { items?: readonly HomeMetric[] }) {
  return (
    <section className="section home-metrics">
      <div className="section-inner">
        <div className="metrics-wrap fade">
          <div className="metrics-strip">
            {items.map((item) => (
              <div key={item.label} className="metric-item">
                <div className="metric-num">{item.value}</div>
                <div className="metric-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
