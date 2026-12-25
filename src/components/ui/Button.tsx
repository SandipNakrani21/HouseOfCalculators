import Link from "@/components/ui/Link";
import type { ComponentProps, ReactNode } from "react";

export type ButtonVariant = "primary" | "outline" | "ghost" | "white";
export type ButtonSize = "sm" | "md" | "lg";

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconEnd?: ReactNode;
  square?: boolean;
  className?: string;
  children?: ReactNode;
};

export function buttonClass({
  variant = "primary",
  size = "md",
  square = false,
  className = "",
}: Pick<Common, "variant" | "size" | "square" | "className"> = {}): string {
  return `group btn btn-${variant} btn-${size}${square ? " btn-square" : ""} ${className}`.trim();
}

function Content({ icon, iconEnd, children }: Pick<Common, "icon" | "iconEnd" | "children">) {
  return (
    <>
      {icon ? <span aria-hidden className="inline-flex shrink-0 [&>svg]:h-[1.1em] [&>svg]:w-[1.1em]">{icon}</span> : null}
      {children}
      {iconEnd ? (
        <span aria-hidden className="card-arrow inline-flex shrink-0 [&>svg]:h-[1.1em] [&>svg]:w-[1.1em]">
          {iconEnd}
        </span>
      ) : null}
    </>
  );
}

export function Button({
  variant,
  size,
  icon,
  iconEnd,
  square,
  className,
  children,
  type = "button",
  ...rest
}: Common & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button type={type} className={buttonClass({ variant, size, square, className })} {...rest}>
      <Content icon={icon} iconEnd={iconEnd}>{children}</Content>
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  icon,
  iconEnd,
  square,
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "children" | "className">) {
  return (
    <Link className={`${buttonClass({ variant, size, square, className })}`} {...rest}>
      <Content icon={icon} iconEnd={iconEnd}>{children}</Content>
    </Link>
  );
}
