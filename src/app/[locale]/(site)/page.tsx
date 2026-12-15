import type { Metadata } from "next";
import { homeContent } from "@/content/home";
import { buildMetadata } from "@/lib/seo";
import { resolveLocale } from "@/lib/locale";
import { profile } from "@/config/profile";
import { common } from "@/content/common";
import { CtaBand } from "@/components/ui/CtaBand";
import { HomeHero } from "@/components/pages/home/HomeHero";
import { ProofLedger } from "@/components/pages/home/ProofLedger";
import { ServicesSection } from "@/components/pages/home/ServicesSection";
import { SelectedWork } from "@/components/pages/home/SelectedWork";
import { ProcessSection } from "@/components/pages/home/ProcessSection";
import { PlatformsSection } from "@/components/pages/home/PlatformsSection";
import { AboutBrief } from "@/components/pages/home/AboutBrief";
import { Faq } from "@/components/pages/home/Faq";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { title, description } = homeContent[locale].meta;
  // The home page uses the full positioning line instead of the "%s — Name" template.
  return { ...buildMetadata({ locale, slug: "", title, description }), title: { absolute: `${profile.name} — ${title}` } };
}

/**
 * Offer and paperwork, then proof, then the detail a client asks for in order:
 * what, shown where, how it runs, how payment is protected, who, and the first questions.
 */
export default async function HomePage({ params }: Props) {
  const locale = await resolveLocale(params);
  const c = homeContent[locale];
  return (
    <>
      <HomeHero locale={locale} />
      <ProofLedger locale={locale} />
      <ServicesSection locale={locale} />
      <SelectedWork locale={locale} />
      <ProcessSection locale={locale} />
      <PlatformsSection locale={locale} />
      <AboutBrief locale={locale} />
      <Faq locale={locale} />
      <CtaBand locale={locale} title={c.closing.title} body={c.closing.body} label={common[locale].cta.startProject} />
    </>
  );
}
