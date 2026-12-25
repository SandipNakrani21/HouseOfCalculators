import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AmortisationExample } from "@/components/guides/AmortisationExample";
import { AnswerTableView, BarFigure, QuickAnswer } from "@/components/seo/QuickAnswer";
import { answerSources, hasAnswers, hasLocalSources, pageAnswer } from "@/config/page-answers";
import { ExplainerVideo } from "@/components/seo/ExplainerVideo";
import { PageLearning } from "@/components/seo/PageLearning";
import { guideDates } from "@/lib/guide-dates";
import { Accordion } from "@/components/ui/Accordion";
import { CalculatorCard, CardGrid } from "@/components/ui/ContentCard";
import { CTABanner } from "@/components/ui/CTABanner";
import { IconTile } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader, ViewAllLink } from "@/components/ui/SectionHeader";
import { categoryKey } from "@/config/categories";
import { GUIDES, getGuide, guidesIn } from "@/config/guides/definitions";
import { LOCALES, localeFromPath } from "@/config/locales";
import { createTranslator } from "@/lib/i18n";
import {
  absoluteUrl,
  categoryPath,
  contentPath,
  localeHome,
  sectionPath,
} from "@/lib/routes";
import { buildMetadata, faqSchema, jsonLd, publisherRef, readyLocales, SITE_NAME } from "@/lib/seo";
import { itemVisual, sectionVisual } from "@/lib/visuals";
import { calculatorsCta } from "@/lib/cta";
import { allContent } from "@/lib/content";
import { COUNTRIES } from "@/config/countries";
import { guideSources } from "@/config/guides/sources";
import { createFormatter } from "@/lib/format";
import { formatGuideExample } from "@/lib/guide-example-format";

type Params = { locale: string; category: string; slug: string };

export function generateStaticParams() {
  return readyLocales().flatMap((code) =>
    GUIDES.map((guide) => ({
      locale: LOCALES[code].path,
      category: guide.category,
      slug: guide.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: path, category, slug } = await params;
  const locale = localeFromPath(path);
  const guide = getGuide(slug);
  if (!locale || !guide || guide.category !== category) return {};

  const t = createTranslator(locale.language, locale.code);
  const guidePath = contentPath(locale.code, "guides", category, slug);
  const dates = guideDates(guide, guidePath);
  return buildMetadata({
    locale: locale.code,
    path: guidePath,
    title: t(guide.titleKey),
    description: t(guide.descKey),
    type: "article",
    articleDates: dates,
    image: {
      url: absoluteUrl(`${contentPath(locale.code, "guides", category, slug)}/opengraph-image`),
      width: 1200,
      height: 675,
    },
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale: path, category, slug } = await params;
  const locale = localeFromPath(path);
  const guide = getGuide(slug);
  if (!locale || !guide || guide.category !== category) notFound();

  const t = createTranslator(locale.language, locale.code);
  const code = locale.code;
  const title = t(guide.titleKey);
  const url = contentPath(code, "guides", category, slug);
  const dates = guideDates(guide, url);
  const reviewed = dates.modified;
  const related = guidesIn(guide.category).filter((item) => item.slug !== slug);
  const sources = [...(hasLocalSources(code, url) ? [] : guideSources(slug)), ...answerSources(code, url)];
  const extra = pageAnswer(code, url);
  const faqItems = [
    ...guide.faqKeys.map((key) => ({ id: key, question: t(`${key}.q`), answer: t(`${key}.a`) })),
    ...(extra?.faq ?? []).map((item, index) => ({ id: `answer-${index}`, ...item })),
  ];
  // Most guides open with the answer itself; the others have one written for them.
  const answer = hasAnswers(code) ? extra?.answer ?? t(guide.introKeys[0]) : undefined;
  const introKeys = answer && !extra?.answer ? guide.introKeys.slice(1) : guide.introKeys;
  const countryCode = locale.defaultCountry;
  const destinations = allContent({ locale: code, country: countryCode, t,
    calcContext: { countryCode, country: COUNTRIES[countryCode], t, fmt: createFormatter(countryCode, locale.language, t) } });
  const relatedHref = (link: (typeof guide.related)[number]) => link.slug
    ? contentPath(code, link.section, link.category, link.slug)
    : categoryPath(code, link.section, link.category);
  const publishedRelated = guide.related.filter(link => !link.slug || destinations.some(item => item.href === relatedHref(link)));

  // Article markup describes what is actually on the page: a dated, titled
  // explanation. Nothing is claimed here that a reader cannot see.
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: t(guide.descKey),
    inLanguage: code,
    datePublished: dates.published,
    dateModified: reviewed,
    // The guide's generated share image (opengraph-image.tsx beside this page).
    image: absoluteUrl(`${url}/opengraph-image`),
    mainEntityOfPage: absoluteUrl(url),
    author: publisherRef(),
    publishingPrinciples: absoluteUrl(`${localeHome(code)}/about#how-we-check`),
    publisher: { ...publisherRef(), logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 } },
    ...(sources.length ? { citation: sources.map(({ name, href }) => ({ "@type": "WebPage", name, url: href })) } : {}),
  };

  return (
    <>
      <PageHeader
        width="prose"
        breadcrumbLabel={t("a11y.breadcrumb")}
        trail={[
          { name: t("nav.home"), path: localeHome(code) },
          { name: t("section.guides"), path: sectionPath(code, "guides") },
          {
          name: t(categoryKey("guides", guide.category)),
          path: categoryPath(code, "guides", guide.category),
          },
          { name: title, path: url },
        ]}
        visual={itemVisual("guides", guide.category, guide.slug)}
        eyebrow={t("section.guides")}
        title={title}
        description={t(guide.descKey)}
      >
        <p className="mt-3 text-xs font-medium text-muted">
          {/* Written the way the locale writes dates (September 21, 2026 /
              21 September 2026); the machine-readable form stays ISO. */}
          <time dateTime={reviewed}>
            {t("guide.reviewed", {
              date: new Intl.DateTimeFormat(code, { dateStyle: "long", timeZone: "UTC" }).format(new Date(reviewed)),
            })}
          </time>
        </p>
        <Link data-guide-publisher href={`${localeHome(code)}/about`} className="mt-2 inline-block text-sm text-primary underline underline-offset-4">
          {t("guide.editorial.publisher", { publisher: SITE_NAME })}
        </Link>
      </PageHeader>
      <div className="container-prose pb-12 sm:pb-16">
        <article>
          {answer ? <div className="mb-8"><QuickAnswer locale={code} path={url} content={{ answer }} /></div> : null}
          <div className="space-y-4">
            {introKeys.map((key) => (
              <p key={key} className="text-base leading-relaxed">
                {t(key)}
              </p>
            ))}
          </div>

          <PageLearning path={url} className="mt-10" />

          {extra?.table ? <section className="mt-10"><AnswerTableView table={extra.table} />{extra.figure ? <div className="mt-8"><BarFigure {...extra.figure} /></div> : null}</section> : null}

          <ExplainerVideo locale={code} path={url} className="mt-10" />

          {guide.amortisationExample ? <AmortisationExample
            example={guide.amortisationExample}
            t={t}
            fmt={createFormatter(countryCode, locale.language, t)}
            locale={code}
          /> : null}

          {guide.formula ? (
            <section data-reveal="up" className="mt-10">
              <h2 className="mb-3 text-xl font-bold">{t("calc.formula")}</h2>
              <p className="result-box tabular text-lg font-bold sm:text-xl">
                {guide.formula.expression}
              </p>
              <dl className="mt-4 divide-y divide-border border-t border-border">
                {guide.formula.variables.map((variable) => (
                  <div key={variable.symbol} className="flex gap-4 py-2.5">
                    <dt className="tabular w-12 shrink-0 font-semibold text-primary">
                      {variable.symbol}
                    </dt>
                    <dd className="text-sm text-muted">{t(variable.key)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {guide.stepKeys?.length ? (
            <section data-reveal="up" className="mt-10">
              <h2 className="mb-3 text-xl font-bold">{t(guide.stepsTitleKey ?? "guide.steps")}</h2>
              <ol className="space-y-3">
                {guide.stepKeys.map((key, index) => (
                  <li key={key} className="flex gap-3">
                    <span
                      aria-hidden
                      className="tabular grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary"
                    >
                      {index + 1}
                    </span>
                    <span className="text-sm leading-relaxed">{t(key)}</span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {guide.workedExample ? (
            <section data-reveal="up" className="mt-10">
              <h2 className="mb-3 text-xl font-bold">{t("guide.workedExample")}</h2>
              <p className="mb-4 text-sm leading-relaxed text-muted">
                {t(guide.workedExample.introKey)}
              </p>
              <dl className="card overflow-hidden">
                {guide.workedExample.rows.map((row) => (
                  <div
                    key={row.key}
                    className="flex justify-between gap-4 border-b border-border px-4 py-2.5 last:border-0"
                  >
                    <dt className="text-sm text-muted">{t(row.key)}</dt>
                    <dd className="tabular text-sm font-medium">{formatGuideExample(row.value, code)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 rounded-md bg-primary-soft px-5 py-4 text-center">
                <span className="block text-sm text-muted">
                  {t(guide.workedExample.resultKey)}
                </span>
                <span className="tabular mt-1 block text-2xl font-bold text-primary">
                  {formatGuideExample(guide.workedExample.resultValue, code)}
                </span>
              </p>
            </section>
          ) : null}

          <aside data-guide-editorial className="mt-10 space-y-3 rounded-md border border-border p-4 text-sm leading-relaxed text-muted">
            <h2 className="font-semibold text-heading">{t("quality.editorialTitle")}</h2>
            <p>{t("quality.editorialChecks")}</p>
            <p>{t("quality.editorialReport")}</p>
            <Link href={`${localeHome(code)}/contact`} className="inline-block text-primary underline underline-offset-4">{t("legal.contact.title")}</Link>
          </aside>

          {sources.length ? <section className="mt-10" data-guide-sources={slug}><h2 className="mb-3 text-xl font-bold">{t("calc.sources")}</h2><ul className="space-y-2 text-sm">{sources.map(source => <li key={source.href}><a className="text-primary underline" href={source.href} target="_blank" rel="noreferrer">{source.name}</a></li>)}</ul></section> : null}

          {guide.notesKeys?.length ? (
            <section data-reveal="up" className="mt-10 space-y-4">
              <h2 className="text-xl font-bold">{t(guide.notesTitleKey ?? "guide.worthKnowing")}</h2>
              {guide.notesKeys.map((key) => (
                <p key={key} className="text-sm leading-relaxed text-muted">
                  {t(key)}
                </p>
              ))}
            </section>
          ) : null}

          {publishedRelated.length ? <section data-reveal="up" className="mt-10">
            <h2 className="mb-3 text-xl font-bold">{t("guide.useTheTool")}</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {publishedRelated.map((link) => (
                <li key={`${link.section}-${link.category}-${link.slug ?? ""}`}>
                  <Link
                    href={relatedHref(link)}
                    className="card card-link group flex items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold text-heading hover:text-primary"
                  >
                    <span className="flex items-center gap-3">
                      <IconTile visual={sectionVisual(link.section)} size="sm" shape="rounded" />
                      {link.slug ? destinations.find((item) => item.href === relatedHref(link))?.title ?? t(`section.${link.section}`) : t(categoryKey(link.section, link.category))}
                    </span>
                    <ArrowRight aria-hidden className="card-arrow h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </section> : null}

          <section data-reveal="up" className="mt-10">
            <h2 className="mb-3 text-xl font-bold">{t("calc.faq")}</h2>
            <Accordion
              items={faqItems}
            />
          </section>
        </article>

        {related.length ? (
          <section className="section-gap">
            <SectionHeader
              title={t("guide.moreGuides")}
              action={<ViewAllLink href={categoryPath(code, "guides", guide.category)} label={t("common.viewAll")} />}
            />
            <CardGrid columns={2}>
              {related.slice(0, 6).map((item) => (
                <li key={item.slug}>
                  <CalculatorCard
                    href={contentPath(code, "guides", item.category, item.slug)}
                    visual={itemVisual("guides", item.category, item.slug)}
                    title={t(item.titleKey)}
                    description={t(item.descKey)}
                  />
                </li>
              ))}
            </CardGrid>
          </section>
        ) : null}

        <CTABanner
          className="mt-16"
          {...calculatorsCta(t, code)}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(article) }}
        />
        {faqItems.length ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: jsonLd(faqSchema(faqItems, code)),
            }}
          />
        ) : null}
      </div>
    </>
  );
}
