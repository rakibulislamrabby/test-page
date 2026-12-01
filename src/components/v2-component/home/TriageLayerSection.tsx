import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { ArchDiagram } from "./ArchDiagram";

const moduleKeys = ["sast", "dast", "api", "waf", "cloud", "thirdParty"] as const;

const richTags = {
  br: () => <br />,
  accent: (chunks: ReactNode) => <span>{chunks}</span>,
};

export async function TriageLayerSection({
  locale = routing.defaultLocale,
}: {
  locale?: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Home.triage" });

  return (
    <section className="v2-section v2-arch">
      <i className="v2-arch__hairline" aria-hidden="true" />
      <div className="v2-wrap">
        <div className="v2-head is-light">
          <div>
            <p className="v2-eyebrow">{t("eyebrow")}</p>
            <h2>{t.rich("title", richTags)}</h2>
          </div>
          <p>{t("lead")}</p>
        </div>
        <ArchDiagram
          modulesLabel={t("modulesLabel")}
          modules={moduleKeys.map((key) => ({
            key,
            title: t(`modules.${key}.title`),
            copy: t(`modules.${key}.copy`),
          }))}
          core={t("core")}
          humanTitle={t("human.title")}
          humanCopy={t("human.copy")}
          queueTitle={t("queue.title")}
          queueCopy={t("queue.copy")}
        />
      </div>
    </section>
  );
}
