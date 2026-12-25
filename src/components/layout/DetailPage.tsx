import { BookOpen, CircleHelp, Globe2, Lightbulb } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExplainerVideo } from "@/components/seo/ExplainerVideo";
import { PageLearning } from "@/components/seo/PageLearning";
import { BarFigure, QuickAnswer, SourceList } from "@/components/seo/QuickAnswer";

import { Accordion } from "@/components/ui/Accordion";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { CalculatorCard, CardGrid } from "@/components/ui/ContentCard";
import { CountryBadge } from "@/components/ui/CountryBadge";
import { CTABanner } from "@/components/ui/CTABanner";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader, ViewAllLink } from "@/components/ui/SectionHeader";
import type { CountryCode } from "@/config/countries";
import { answerCopy } from "@/config/answer-copy";
import { answerSources, answersUpdated, hasAnswers, pageAnswer, type PageAnswer } from "@/config/page-answers";
import type { LocaleCode } from "@/config/locales";
import { faqSchema, jsonLd, webApplicationSchema, webPageSchema } from "@/lib/seo";
import type { Visual } from "@/lib/visuals";

/**
 * The template every calculator, converter and tool page follows:
 *
 *   Breadcrumb → title and intro → the calculator card →
 *   How it works / formula → FAQ → guides → other countries → related grid →
 *   call to action
 *
 * New tool-like pages should use this rather than laying out their
 * own, so they all read as one product.
 */

export type RelatedItem = {
  key: string;
  href: string;
  title: string;
  description?: string;
  visual?: Visual;
};

export function DetailPage({
  trail,
  breadcrumbLabel,
  header,
  children,
  howItWorks,
  faq,
  guides,
  elsewhere,
  related,
  cta,
  locale,
  appCategory,
  schema = "application",
  canonicalPath,
  sources,
  quickAnswer,
}: {
  trail: Crumb[];
  /** For the structured data: the page's locale. */
  locale: LocaleCode;
  /** schema.org application category, e.g. "FinanceApplication". */
  appCategory?: string;
  /** "page" for reference material (tables), which is not an application. */
  schema?: "application" | "page";
  /** Search identity for a usable alias of an otherwise identical tool. */
  canonicalPath?: string;
  /** Source URLs already rendered in the explanation, also described in JSON-LD. */
  sources?: readonly string[];
  /** A calculated answer, for pages without one written in config/page-answers. */
  quickAnswer?: PageAnswer;
  breadcrumbLabel: string;
  header: {
    title: string;
    description?: string;
    eyebrow?: string;
    visual?: Visual;
    /** Extra lines under the intro, e.g. a country note. */
    note?: ReactNode;
  };
  /** The calculator card itself. */
  children: ReactNode;
  howItWorks?: { title: string; body: ReactNode };
  faq?: { title: string; items: { id: string; question: string; answer: string; references?: { name: string; url: string }[]; sourceLink?: { href: string; label: string } }[] };
  /** The guides that explain this page (see lib/guide-links). */
  guides?: { title: string; items: RelatedItem[] };
  /** A country tool: the same tool for the other countries that have it. */
  elsewhere?: { title: string; items: { key: string; href: string; label: string; country: CountryCode }[] };
  related?: { title: string; items: RelatedItem[]; viewAll?: { href: string; label: string } };
  cta: { title: string; body: string; cta: string; href: string };
}) {
  const path = trail[trail.length - 1]?.path ?? "/";
  const written = pageAnswer(locale, path);
  const answer = { ...quickAnswer, ...written };
  const extraSources = answerSources(locale, path).filter((source) => !sources?.includes(source.href));
  const allSources = [...(sources ?? []), ...extraSources.map((source) => source.href)];
  const updated = answersUpdated(locale, path);
  const faqItems = [
    ...(faq?.items ?? []),
    ...(answer.faq ?? []).map((item, index) => ({ id: `answer-${index}`, ...item })),
  ];
  const faqTitle = faq?.title ?? (hasAnswers(locale) ? answerCopy(locale).labels.faq : "");

  return (
    <div data-detail-page>
      <PageHeader
        width="page"
        trail={trail}
        breadcrumbLabel={breadcrumbLabel}
        visual={header.visual}
        eyebrow={header.eyebrow}
        title={header.title}
        description={header.description}
      >
        {header.note}
      </PageHeader>
      <div className="container-page pb-12 sm:pb-16">
        <div>
          <div data-detail-content className="min-w-0 space-y-6">
            <QuickAnswer locale={locale} path={path} content={answer} />
            {children}

            {/* Below the tool, so the calculator stays near the top on a phone. */}
            {answer.figure ? <section className="card p-5 sm:p-7"><BarFigure {...answer.figure} /></section> : null}
            <ExplainerVideo locale={locale} path={path} />

            {howItWorks ? (
              <ContentSection icon={<Lightbulb className="h-5 w-5" />} tone="amber" title={howItWorks.title}>
                {howItWorks.body}
              </ContentSection>
            ) : null}

            <PageLearning path={path} />

            {faqItems.length ? (
              <ContentSection icon={<CircleHelp className="h-5 w-5" />} tone="violet" title={faqTitle}>
                <Accordion
                  items={faqItems.map((item: NonNullable<typeof faq>["items"][number]) => ({
                    id: item.id, question: item.question,
                    answer: item.sourceLink ? <>
                      <p data-faq-answer>{item.answer}</p>
                      <a href={item.sourceLink.href} className="mt-2 inline-block text-primary underline underline-offset-4">{item.sourceLink.label}</a>
                    </> : item.answer,
                  }))}
                />
              </ContentSection>
            ) : null}

            <SourceList locale={locale} sources={extraSources} />

            {guides?.items.length ? (
              <div data-print-exclude>
              <ContentSection icon={<BookOpen className="h-5 w-5" />} tone="teal" title={guides.title}>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {guides.items.map((item) => (
                    <li key={item.key}>
                      <CalculatorCard href={item.href} visual={item.visual} title={item.title} description={item.description} />
                    </li>
                  ))}
                </ul>
              </ContentSection>
              </div>
            ) : null}

            {elsewhere?.items.length ? (
              <div data-print-exclude>
              <ContentSection icon={<Globe2 className="h-5 w-5" />} tone="blue" title={elsewhere.title}>
                <ul className="flex flex-wrap gap-2">
                  {elsewhere.items.map((item) => (
                    <li key={item.key}>
                      <Link href={item.href} className="chip chip-outline">
                        <CountryBadge code={item.country} />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </ContentSection>
              </div>
            ) : null}
          </div>

        </div>

        {related?.items.length ? (
          <section data-print-exclude className="section-gap">
            <SectionHeader
              title={related.title}
              action={related.viewAll ? <ViewAllLink href={related.viewAll.href} label={related.viewAll.label} /> : undefined}
            />
            <CardGrid columns={3}>
              {related.items.map((item) => (
                <li key={item.key}>
                  <CalculatorCard href={item.href} visual={item.visual} title={item.title} description={item.description} />
                </li>
              ))}
            </CardGrid>
          </section>
        ) : null}

        <div data-print-exclude><CTABanner className="mt-16 lg:mt-20" {...cta} /></div>

        {/* What the page is, and the questions it answers, for search and answer engines. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(
              schema === "page"
                ? webPageSchema({
                    name: header.title,
                    description: header.description ?? header.title,
                    path: canonicalPath ?? path,
                    locale,
                    dateModified: updated,
                    sources: allSources,
                  })
                : webApplicationSchema({
                    name: header.title,
                    description: header.description ?? header.title,
                    path: canonicalPath ?? path,
                    locale,
                    category: appCategory,
                    dateModified: updated,
                    sources: allSources,
                  }),
            ),
          }}
        />
        {faqItems.length ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(faqItems, locale)) }}
          />
        ) : null}
      </div>
    </div>
  );
}

/** A white card section with a coloured icon beside its heading. */
export function ContentSection({
  icon,
  tone,
  title,
  children,
}: {
  icon: ReactNode;
  tone: Visual["tone"];
  title: string;
  children: ReactNode;
}) {
  return (
    <section data-reveal="up" className="card p-5 sm:p-7">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-bold">
        <span aria-hidden className={`tile tone-${tone} h-9 w-9 rounded-md`}>
          {icon}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
