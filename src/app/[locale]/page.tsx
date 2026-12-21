import { About } from "@/components/About";
import { AiTools } from "@/components/AiTools";
import { Hero } from "@/components/Hero";
import { KineticMarquee } from "@/components/KineticMarquee";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { VolumetricSpotlight } from "@/components/VolumetricSpotlight";
import { WorkLanes } from "@/components/WorkLanes";
import { getLocalizedProjects } from "@/content/projects";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, type Locale } from "@/i18n/config";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dictionary = getDictionary(locale);
  const systems = getLocalizedProjects(locale);

  return (
    <main id="main" className="overflow-x-clip">
      <VolumetricSpotlight />
      <Hero locale={locale} dictionary={dictionary} />
      <KineticMarquee dictionary={dictionary} />
      <About dictionary={dictionary} />
      <AiTools dictionary={dictionary} />
      <Services locale={locale} dictionary={dictionary} />
      <ProcessTimeline dictionary={dictionary} />
      <WorkLanes locale={locale} dictionary={dictionary} projects={systems} />
      <SiteFooter locale={locale} dictionary={dictionary} />
    </main>
  );
}
