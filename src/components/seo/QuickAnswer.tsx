import Link from "next/link";

import { answerCopy } from "@/config/answer-copy";
import { ANSWERS_UPDATED, hasAnswers, type AnswerBar, type AnswerSource, type AnswerTable, type PageAnswer } from "@/config/page-answers";
import { OPERATOR } from "@/config/legal/definitions";
import type { LocaleCode } from "@/config/locales";
import { reviewerFor } from "@/config/reviewers";
import { localeHome } from "@/lib/routes";

/** The page's question answered in a paragraph, with who publishes it and when it changed. */
export function QuickAnswer({ locale, path, content }: { locale: LocaleCode; path: string; content: PageAnswer }) {
  if (!content.answer || !hasAnswers(locale)) return null;
  const { labels } = answerCopy(locale);
  const reviewer = reviewerFor(locale, path);
  const date = (iso: string) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
  return (
    <section data-quick-answer className="card p-5 sm:p-7">
      <h2 className="text-lg font-bold text-heading">{labels.title}</h2>
      <p className="mt-2 leading-relaxed text-foreground">{content.answer}</p>
      <p className="mt-4 text-xs text-muted">
        {labels.updated}{" "}
        <time dateTime={ANSWERS_UPDATED}>{date(ANSWERS_UPDATED)}</time>
        {OPERATOR.entity ? (
          <>
            {" · "}
            {labels.publisher}{" "}
            <Link href={`${localeHome(locale)}/about`} className="text-primary underline underline-offset-4">
              {OPERATOR.entity}
            </Link>
          </>
        ) : null}
      </p>
      {reviewer ? (
        <p className="mt-1 text-xs text-muted">
          {labels.reviewer}{" "}
          <a href={reviewer.profile} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">{reviewer.name}</a>
          {`, ${reviewer.qualification} · `}
          <time dateTime={reviewer.reviewed}>{date(reviewer.reviewed)}</time>
        </p>
      ) : null}
    </section>
  );
}

/** A small server-rendered bar chart. Every value is also written as text. */
export function BarFigure({ caption, bars }: { caption: string; bars: AnswerBar[] }) {
  const max = Math.max(...bars.map((bar) => bar.value));
  if (bars.length < 2 || !(max > 0)) return null;
  return (
    <figure className="max-w-2xl">
      <figcaption className="mb-3 text-sm font-medium text-heading">{caption}</figcaption>
      <dl className="space-y-3">
        {bars.map((bar) => (
          <div key={bar.label} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 text-sm">
            <dt className="min-w-0 text-muted">{bar.label}</dt>
            <dd className="tabular font-semibold text-heading">{bar.display}</dd>
            <dd aria-hidden className="col-span-2 h-2 rounded-full bg-bg-soft">
              <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.max(1, (bar.value / max) * 100)}%` }} />
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function AnswerTableView({ table }: { table: AnswerTable }) {
  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <caption className="mb-3 text-start text-sm font-medium text-heading">{table.caption}</caption>
        <thead><tr>{table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => index === 0
                ? <th scope="row" key={index}>{cell}</th>
                : <td className="tabular" key={index}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SourceList({ locale, sources }: { locale: LocaleCode; sources: AnswerSource[] }) {
  if (!hasAnswers(locale) || !sources.length) return null;
  return (
    <section className="card p-5 sm:p-7">
      <h2 className="text-lg font-bold text-heading">{answerCopy(locale).labels.sources}</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {sources.map((source) => (
          <li key={source.href}>
            <a className="text-primary underline underline-offset-4 [overflow-wrap:anywhere]" href={source.href} target="_blank" rel="noreferrer">{source.name}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
