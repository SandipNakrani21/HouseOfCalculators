"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

import { ActionBar } from "@/components/ui/ActionBar";
import { FactList, ResultBox } from "@/components/ui/Form";
import { ToolValidationContext } from "./ValidatedInput";
import { useLocale } from "@/lib/locale-context";
export { NumberInput, ToolButton, EntryInput } from "./ValidatedInput";

export { Field, inputClass, selectClass } from "@/components/ui/Form";

export const ToolResetContext = createContext<(() => void) | null>(null);

export function ToolCard({ children }: { children: ReactNode }) {
  const reset = useContext(ToolResetContext);
  const { invalid } = useContext(ToolValidationContext);
  const { t } = useLocale();
  const interactive = useSyncExternalStore(subscribeNever, readInteractive, readNotInteractive);
  return (
    <section className="card animate-fade-up p-5 sm:p-8">
      <fieldset disabled={!interactive} aria-busy={!interactive} className="min-w-0">
      <legend className="sr-only">{t("calc.inputs")}</legend>
      {children}
      {invalid ? <p role="status" className="mt-6 rounded-md bg-bg-soft p-4 text-alert">{t("calc.validation.incomplete")}</p> : null}
      {reset ? invalid ? <button type="button" onClick={reset} className="btn btn-outline btn-md mt-7">{t("common.reset")}</button> : <ActionBar className="mt-7" layout="row" onReset={reset} /> : null}
      </fieldset>
    </section>
  );
}

const subscribeNever = () => () => {};
const readInteractive = () => true;
const readNotInteractive = () => false;

export function ToolFields({ children }: { children: ReactNode }) {
  return <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">{children}</div>;
}

export function ToolResult({
  label,
  value,
  detail,
  tone = "primary",
  live = "polite",
}: {
  label: string;
  value: string;
  detail?: ReactNode;
  tone?: "primary" | "warning";
  live?: "polite" | "off";
}) {
  const { invalid } = useContext(ToolValidationContext);
  if (invalid) return null;
  return (
    <ResultBox
      className="mt-6"
      label={label}
      value={value}
      size="md"
      detail={detail}
      live={live}
      tone={tone === "warning" ? "quiet" : "primary"}
    />
  );
}

export function ToolFacts({ items }: { items: { label: string; value: string }[] }) {
  const { invalid } = useContext(ToolValidationContext);
  if (invalid) return null;
  return <FactList className="mt-4" items={items} />;
}
