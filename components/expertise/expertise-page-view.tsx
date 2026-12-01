import type { ExpertiseData } from "@/lib/expertise-types";
import { ExpertiseHero } from "@/components/expertise/expertise-hero";
import { ExpertiseSectionNavigator } from "@/components/expertise/section-navigator";
import { CoreExpertiseSection } from "@/components/expertise/core-expertise-section";
import { TechnicalArsenalDynamic } from "@/components/expertise/technical-arsenal-dynamic";
import { EngineeringApproachSection } from "@/components/expertise/engineering-approach-section";
import { CurrentlyExploringSection } from "@/components/expertise/currently-exploring-section";

export function ExpertisePageView({ data }: { data: ExpertiseData }) {
  const capabilityCount = data.expertiseCategories.length;

  return (
    <main>
      <ExpertiseHero
        categoryCount={capabilityCount}
        techCount={data.technologies.length}
        exploringCount={data.exploringTopics.length}
      />

      <ExpertiseSectionNavigator sections={data.sections} />

      {data.sections.map((section) => {
        switch (section.id) {
          case "core_expertise":
            return (
              <CoreExpertiseSection
                key={section.id}
                meta={section}
                categories={data.expertiseCategories}
              />
            );
          case "technical_arsenal":
            return (
              <TechnicalArsenalDynamic
                key={section.id}
                meta={section}
                categories={data.techCategories}
                technologies={data.technologies}
              />
            );
          case "engineering_approach":
            return (
              <EngineeringApproachSection
                key={section.id}
                meta={section}
                items={data.workflowsAndTools}
              />
            );
          case "currently_exploring":
            return (
              <CurrentlyExploringSection
                key={section.id}
                meta={section}
                topics={data.exploringTopics}
              />
            );
          default:
            return null;
        }
      })}
    </main>
  );
}
