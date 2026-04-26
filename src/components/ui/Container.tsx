import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl";
  as?: "div" | "section" | "article" | "main";
}

/**
 * Contenedor estándar con max-width responsivo y padding horizontal.
 *
 * Tamaños disponibles:
 * - sm: max-w-2xl (672px) — para texto largo / artículos
 * - md: max-w-4xl (896px) — default, contenido general
 * - lg: max-w-6xl (1152px) — grids amplios
 * - xl: max-w-7xl (1280px) — full layouts
 */
export function Container({
  className,
  size = "md",
  as: Component = "div",
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-6 sm:px-8",
        {
          "max-w-2xl": size === "sm",
          "max-w-4xl": size === "md",
          "max-w-6xl": size === "lg",
          "max-w-7xl": size === "xl",
        },
        className
      )}
      {...props}
    />
  );
}