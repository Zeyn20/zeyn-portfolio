import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * Función helper que genera las clases del botón.
 * Compartida entre Button, ButtonLink y ButtonExternal.
 */
function getButtonClasses({
  variant = "primary",
  size = "md",
  className,
}: StyleProps): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all",
    "focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none",
    {
      // Variantes
      "bg-accent text-accent-fg hover:opacity-90": variant === "primary",
      "border border-border text-fg hover:bg-muted": variant === "secondary",
      "text-fg hover:bg-muted": variant === "ghost",

      // Tamaños
      "px-3 py-1.5 text-sm": size === "sm",
      "px-4 py-2 text-sm": size === "md",
      "px-6 py-3 text-base": size === "lg",
    },
    className
  );
}

/* ============================================================
   Button — botón estándar HTML
   Uso: <Button onClick={...}>Click me</Button>
   ============================================================ */
type ButtonProps = StyleProps & ComponentProps<"button">;

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={getButtonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </button>
  );
}

/* ============================================================
   ButtonLink — link interno con Next.js Link
   Uso: <ButtonLink href="/proyectos">Ver proyectos</ButtonLink>
   ============================================================ */
type ButtonLinkProps = StyleProps & ComponentProps<typeof Link>;

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={getButtonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </Link>
  );
}

/* ============================================================
   ButtonExternal — link a URL externa con target="_blank"
   Uso: <ButtonExternal href="https://github.com/...">GitHub</ButtonExternal>
   ============================================================ */
type ButtonExternalProps = StyleProps & ComponentProps<"a">;

export function ButtonExternal({
  variant,
  size,
  className,
  children,
  href,
  ...props
}: ButtonExternalProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={getButtonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </a>
  );
}