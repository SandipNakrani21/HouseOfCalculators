"use client";

import { ActionBar } from "@/components/ui/ActionBar";
import type {
  CalculatorResult,
  FieldValues,
  ResultKind,
} from "@/config/calculators/types";
import type { CountryCode } from "@/config/countries";
import { downloadCsv } from "@/lib/csv";
import { buildShareUrl } from "@/lib/share-link";

export function ResultActions({
  title,
  values,
  result,
  format,
  t,
  country,
  version,
  onReset,
}: {
  title: string;
  values: FieldValues;
  result: CalculatorResult;
  format: (value: number | string, kind: ResultKind, decimals?: number) => string;
  t: (key: string, params?: Record<string, string | number>) => string;
  country?: CountryCode;
  version?: number;
  onReset: () => void;
}) {
  const exportCsv = () => {
    const rows: string[][] = [[t("export.item"), t("export.value")]];
    rows.push([
      t(result.primary.labelKey),
      format(result.primary.value, result.primary.kind, result.primary.decimals) + (result.primary.hintKey ? ` (${t(result.primary.hintKey)})` : ""),
    ]);
    for (const row of result.rows) {
      rows.push([t(row.labelKey), format(row.value, row.kind, row.decimals) + (row.hintKey ? ` (${t(row.hintKey)})` : "")]);
    }

    for (const view of result.breakdown ?? []) {
      rows.push([], [t(view.labelKey)]);
      rows.push(view.columns.map((column) => t(column.labelKey)));
      for (const entry of view.rows) {
        rows.push(
          view.columns.map((column) => format(entry[column.key], column.kind, column.decimals)),
        );
      }
    }

    downloadCsv(title, rows);
  };

  return (
    <ActionBar
      className="mt-6"
      layout="row"
      onReset={onReset}
      onDownloadCsv={exportCsv}
      shareUrl={() => buildShareUrl(window.location.href, values, country, version)}
      shareTitle={title}
      shareNotice={t("actions.sharePrivacy")}
    />
  );
}
