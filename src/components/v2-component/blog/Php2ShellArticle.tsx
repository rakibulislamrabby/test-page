import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  Activity,
  Check,
  Clock,
  Cloud,
  CodeXml,
  ScanSearch,
  Search,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { ArticleToc } from "@/components/v2-component/blog/ArticleToc";
import { CopyArticleLink } from "@/components/v2-component/blog/CopyArticleLink";
import { Link } from "@/i18n/navigation";
import { demoPath } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import "../home/home.css";
import "./php2shell-article.css";

const heroDiagramSvg = readFileSync(
  join(process.cwd(), "public/assets/blogs/php2shell-hero-diagram.svg"),
  "utf8",
);

const responseSteps = [
  { icon: Activity, label: "Suspicious Traffic" },
  { icon: Search, label: "Athena Investigation" },
  { icon: CodeXml, label: "AI-Assisted Rule Generation" },
  { icon: ShieldCheck, label: "Reviewed WAF Mitigation" },
  { icon: Check, label: "Permanent PHP Update & Verification" },
];

export function Php2ShellArticle({ locale }: { locale: Locale }) {
  return (
    <div className="v2 php2shell-page" lang={locale}>
      <V2Header />
      <main className="php2shell">
        <section className="php2shell__hero-band">
          <div className="php2shell__wrap">
            <header className="php2shell__hero">
              <div>
                <p className="php2shell__kicker">Application security insights</p>
                <h1>
                  <span className="php2shell__subject">PHP2Shell:</span>
                  Why Waiting for a Patch Rollout <em>Could Cost You</em>
                </h1>
                <p className="php2shell__lead">
                  The security patch is available. But what protects your applications while it
                  is still being deployed?
                </p>
                <p className="php2shell__meta">
                  <Clock size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>4 min read</span>
                  <span className="php2shell__rule" aria-hidden="true" />
                  <span>PHP security</span>
                  <span className="php2shell__rule" aria-hidden="true" />
                  <span>Agentic WAF</span>
                </p>
              </div>

              <figure
                className="php2shell__diagram"
                aria-label="Athena WAF adds protection during the gap between a patch becoming available and verified deployment."
              >
                <div
                  className="php2shell__scene"
                  role="img"
                  aria-label="Incoming traffic reaches Athena Agentic WAF before the PHP application runtime"
                  dangerouslySetInnerHTML={{ __html: heroDiagramSvg }}
                />

                <div className="php2shell__timeline" role="group" aria-label="Patch rollout timeline">
                  <p className="php2shell__timeline-title">Patch rollout timeline</p>
                  <ol className="php2shell__milestones">
                    <li>Patch available</li>
                    <li>Deployment verified</li>
                  </ol>
                  <div className="php2shell__track">
                    <i className="php2shell__track-start" aria-hidden="true" />
                    <span>Patch rollout gap</span>
                  </div>
                  <p className="php2shell__timeline-steps">Test · Approve · Deploy</p>
                  <p className="php2shell__protect">
                    <svg className="php2shell__protect-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6Z" />
                      <path d="m8 12 3 3 5-6" />
                    </svg>
                    <span>Athena WAF protection across the gap</span>
                  </p>
                </div>
              </figure>
            </header>
          </div>
        </section>

        <div className="php2shell__body">
          <div className="php2shell__wrap">
          <div className="php2shell__layout">
            <aside className="php2shell__side">
              <ArticleToc />
              <CopyArticleLink />
            </aside>

            <article className="php2shell__article" aria-label="PHP2Shell security analysis">
              <section className="php2shell__section" id="rollout-gap" aria-label="The rollout gap">
                <p className="php2shell__intro">
                  On 21 October 2026, two critical PHP vulnerabilities, collectively known as
                  PHP2Shell, received emergency security updates. Both carried a 9.2/10
                  severity rating, with the potential to allow attackers to execute code
                  remotely without authentication.
                </p>
                <p>
                  By 3 November, Singapore&apos;s Cyber Security Agency (CSA) had reported
                  active exploitation against internet-facing firewall management interfaces,
                  including attacks chained with privilege escalation to gain deeper system
                  access.
                </p>
                <p className="php2shell__callout">
                  The worrying part? The patches were already available.
                </p>
                <p>
                  This reveals a critical gap in enterprise security: attackers don&apos;t
                  have to wait for your patch rollout to finish.
                </p>
              </section>

              <section className="php2shell__section" id="why-patching-takes-time">
                <h2>A Patch Being Available Doesn&apos;t Mean Your Systems Are Protected</h2>
                <p>
                  PHP2Shell affects the PHP runtime—the underlying software that executes PHP
                  applications on a server. Even applications with secure source code can remain
                  exposed if their runtime is vulnerable.
                </p>
                <p>For enterprises, applying a security update isn&apos;t always a single operation.</p>
                <p>
                  Consider an organisation running dozens of applications across different
                  servers, cloud environments, and containers.
                </p>
                <p>
                  Updating PHP on the host server doesn&apos;t automatically update older PHP
                  runtimes packaged inside container images. A server may appear patched while
                  its internet-facing application continues running a vulnerable version.
                </p>
                <p>
                  The same challenge extends to legacy applications, third-party systems, and
                  overlooked deployments.
                </p>
                <p>
                  Identifying every vulnerable installation, rebuilding affected containers,
                  testing compatibility, and verifying deployments takes coordination.
                </p>
                <p className="php2shell__callout">
                  And until those updates are successfully deployed, the exposure remains.
                </p>
                <p>
                  This is where reactive patching alone leaves organisations with a difficult
                  question: how do they reduce risk while permanent remediation is underway?
                </p>
              </section>

              <section className="php2shell__section" id="protection-during-rollout">
                <h2>Don&apos;t Just Wait for the Patch - Strengthen Your Defence in the Meantime</h2>
                <p>
                  A Web Application Firewall (WAF) can provide an additional layer of protection
                  by inspecting incoming traffic and mitigating known attack patterns before
                  malicious requests reach vulnerable applications.
                </p>
                <p>
                  With Axiler&apos;s Athena Agentic WAF, this protection is supported by three
                  connected capabilities:
                </p>

                <div className="php2shell__capabilities">
                  <section className="php2shell__capability">
                    <span className="php2shell__icon">
                      <Activity size={26} strokeWidth={1.55} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>Live Traffic Intelligence</h3>
                      <p>
                        Rather than simply generating alerts, Athena provides visibility into
                        suspicious requests, attack patterns, affected application paths, and the
                        context needed to investigate potential threats.
                      </p>
                      <p>
                        Security teams can understand what is happening across protected
                        applications while engineering teams address the underlying vulnerabilities.
                      </p>
                    </div>
                  </section>

                  <section className="php2shell__capability">
                    <span className="php2shell__icon">
                      <CodeXml size={26} strokeWidth={1.55} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>AI-Powered Rule Generation</h3>
                      <p>
                        When suspicious behaviour requires action, Athena allows teams to describe
                        the intended security policy in natural language and generate WAF rules for
                        review.
                      </p>
                      <p>
                        This reduces the manual effort involved in translating threat intelligence
                        into deployable controls.
                      </p>
                    </div>
                  </section>

                  <section className="php2shell__capability">
                    <span className="php2shell__icon">
                      <ShieldCheck size={26} strokeWidth={1.55} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>Virtual Patching</h3>
                      <p>
                        Athena helps generate targeted mitigation rules based on identified threats.
                        Once validated, these rules can be deployed as virtual patches to block
                        matching exploit attempts at the WAF layer, providing protection while
                        permanent software updates are underway.
                      </p>
                    </div>
                  </section>
                </div>

                <figure className="php2shell__diagram-box">
                  <span className="php2shell__diagram-label">The connected response:</span>
                  <ol className="php2shell__flow">
                    {responseSteps.map((step) => (
                      <li key={step.label}>
                        <span className="php2shell__step-icon">
                          <step.icon size={23} strokeWidth={1.55} aria-hidden="true" />
                        </span>
                        <span>{step.label}</span>
                      </li>
                    ))}
                  </ol>
                </figure>

                <aside className="php2shell__notice">
                  <svg className="php2shell__notice-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 11v6m0-10h.01" />
                  </svg>
                  <p>
                    <strong>One important distinction:</strong> WAF mitigation cannot guarantee
                    protection against every PHP2Shell exploitation technique. Updating the
                    vulnerable PHP runtime remains the only complete remediation.
                  </p>
                </aside>
              </section>

              <section className="php2shell__section" id="connected-security-layers">
                <h2>Multiple Security Layers - One Connected Response</h2>
                <p>
                  PHP2Shell also demonstrates why organisations need visibility beyond individual
                  security tools.
                </p>
                <p>
                  A vulnerability scanner may identify outdated PHP. Cloud security may identify
                  an internet-facing deployment. A WAF may observe suspicious requests reaching
                  the application.
                </p>
                <p>Individually, each provides part of the picture.</p>

                <figure className="php2shell__diagram-box php2shell__diagram-box--connected">
                  <span className="php2shell__diagram-label">Separate signals - A fuller picture</span>
                  <div className="php2shell__signal-grid">
                    <div className="php2shell__signal">
                      <ScanSearch size={25} strokeWidth={1.55} aria-hidden="true" />
                      <strong>Vulnerability scanner</strong>
                      <span>Outdated PHP</span>
                    </div>
                    <div className="php2shell__signal">
                      <Cloud size={25} strokeWidth={1.55} aria-hidden="true" />
                      <strong>Cloud security</strong>
                      <span>Internet-facing deployment</span>
                    </div>
                    <div className="php2shell__signal">
                      <Shield size={25} strokeWidth={1.55} aria-hidden="true" />
                      <strong>WAF</strong>
                      <span>Suspicious requests</span>
                    </div>
                  </div>
                  <svg className="php2shell__merge-lines" viewBox="0 0 720 62" aria-hidden="true">
                    <path className="php2shell__outer-merge" d="M114 0v25h246m246-25v25H360" />
                    <path d="M360 0v61m-5-6 5 6 5-6" />
                  </svg>
                  <div className="php2shell__resolve">
                    <strong>Athena + Axiler Resolve</strong>
                    <span>Connected investigation. Prioritised remediation.</span>
                  </div>
                  <figcaption>
                    Relevant findings contribute to a coordinated remediation process
                  </figcaption>
                </figure>

                <p>
                  Axiler&apos;s agentic AppSec suite is designed to connect intelligence across
                  these layers, allowing security teams to investigate threats with greater
                  context and prioritise the systems that require attention.
                </p>
                <p>
                  Through Athena&apos;s connected security modules and Axiler Resolve, relevant
                  findings can contribute to a more coordinated remediation process.
                </p>
                <p>
                  The result is an approach that combines live protection, connected security
                  intelligence, and informed remediation decisions, rather than relying on
                  disconnected alerts.
                </p>
              </section>

              <section className="php2shell__section" id="act-before-the-rollout-ends">
                <h2>The Real Cost Is the Time Attackers Have Before You Act</h2>
                <p>
                  PHP2Shell is a reminder that even a publicly available patch doesn&apos;t
                  immediately eliminate enterprise exposure.
                </p>
                <p>
                  Permanent fixes remain essential. But the time between disclosure and verified
                  deployment must also be treated as a security priority.
                </p>
                <p>
                  With Athena Agentic WAF, Axiler helps organisations move from passive
                  monitoring toward proactive, context-aware application protection.
                </p>
                <div className="php2shell__closing">
                  <p>
                    Because the strongest security response doesn&apos;t begin when the patch
                    rollout finishes.
                  </p>
                  <p>Real-time protection, throughout the patch rollout</p>
                </div>
              </section>

              <section className="php2shell__cta" aria-label="Explore Axiler">
                <p className="php2shell__cta-eyebrow">Connect every layer</p>
                <h2 id="php2shell-talk">
                  Discover how Axiler connects security intelligence across every
                  application layer
                </h2>
                <div className="php2shell__cta-actions">
                  <Link className="php2shell__cta-button" href={demoPath}>
                    Book a demo
                  </Link>
                  <a className="php2shell__cta-mail" href="mailto:sales@axiler.com">
                    sales@axiler.com
                  </a>
                </div>
                <p className="php2shell__cta-note">
                  Book a demo at <Link href={demoPath}>axiler.com</Link>.
                </p>
              </section>
            </article>
          </div>
          </div>
        </div>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
