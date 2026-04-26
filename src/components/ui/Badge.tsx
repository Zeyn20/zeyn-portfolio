import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "accent" | "muted";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  pulse?: boolean;
}

/**
 * Badge pequeño para tags, estados, indicadores.
 * Con prop `pulse` muestra un punto animado tipo "live indicator".
 */
export function Badge({
  variant = "default",
  pulse = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "border border-border text-muted-fg": variant === "default",
          "bg-accent/10 text-accent": variant === "accent",
          "bg-muted text-muted-fg": variant === "muted",
        },
        className
      )}
      {...props}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
      )}
      {children}
    </span>
  );
}