import type { ReactNode } from "react";

import { JsonLd } from "@/components/seo/JsonLd";
import { PageLearning } from "@/components/seo/PageLearning";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { CardGrid, ContentCard } from "@/components/ui/ContentCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { LocaleCode } from "@/config/locales";
import { hubNote } from "@/config/hub-notes";
import { collectionPageSchema } from "@/lib/seo";
import type { Visual } from "@/lib/visuals";

export type ListingItem = {
  key: string;
  href: string;
  title: string;
  description?: string;
  visual?: Visual;
  media?: ReactNode;
};

export type ListingGroup = {
  key: string;
  title: string;
  visual?: Visual;
  action?: ReactNode;
  items: ListingItem[];
};

export function ListingPage({
  locale,
  trail,
  breadcrumbLabel,
  header,
  groups,
  items,
  emptyLabel,
  children,
}: {
  locale: LocaleCode;
  trail: Crumb[];
  breadcrumbLabel: string;
  header: {
    title: string;
    description: string;
    eyebrow?: string;
    visual?: Visual;
    media?: ReactNode;
    children?: ReactNode;
  };
  groups?: ListingGroup[];
  items?: ListingItem[];
  loadMoreLabel: string;
  emptyLabel?: string;
  children?: ReactNode;
}) {
  const shownGroups = groups?.filter((group) => group.items.length) ?? [];
  const note = hubNote(locale, trail[trail.length - 1]?.path);
  const all = groups ? shownGroups.flatMap((group) => group.items) : (items ?? []);

  return (
    <>
      <PageHeader
        width="page"
        breadcrumbLabel={breadcrumbLabel}
        trail={trail}
        visual={header.visual}
        media={header.media}
        eyebrow={header.eyebrow}
        title={header.title}
        description={header.description}
      >
        {header.children}
      </PageHeader>
      <div className="container-page pb-12 sm:pb-16">
        {groups ? (
          shownGroups.map((group) => (
            <section key={group.key} className="mb-16 sm:mb-20">
              <SectionHeader visual={group.visual} title={group.title} action={group.action} />
              <Cards items={group.items} />
            </section>
          ))
        ) : all.length ? (
          <Cards items={all} />
        ) : emptyLabel ? (
          <p className="rounded-lg border border-dashed border-border-strong p-10 text-center text-sm text-muted">
            {emptyLabel}
          </p>
        ) : null}

        {children}
        {note ? (
          <section data-hub-note className="card mt-10 p-5 sm:p-7">
            <h2 className="text-lg font-bold text-heading">{note.title}</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-foreground">{note.text}</p>
          </section>
        ) : null}
        <PageLearning path={trail[trail.length - 1]?.path} className="mt-10" />

        <JsonLd
          data={collectionPageSchema({
            name: header.title,
            description: header.description,
            path: trail[trail.length - 1]?.path ?? "/",
            locale,
            items: all.map((item) => ({ name: item.title, path: item.href })),
          })}
        />
      </div>
    </>
  );
}

function Cards({ items }: { items: ListingItem[] }) {
  return (
    <CardGrid>
      {items.map((item) => (
        <li key={item.key}>
          <ContentCard
            href={item.href}
            visual={item.visual}
            media={item.media}
            title={item.title}
            description={item.description}
          />
        </li>
      ))}
    </CardGrid>
  );
}
