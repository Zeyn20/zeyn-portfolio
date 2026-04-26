"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Navbar sticky en la parte superior del sitio.
 *
 * Contiene:
 * - Logo / nombre (link al home)
 * - Links de navegación con estado activo
 * - Indicador de disponibilidad
 * - Toggle de tema
 *
 * En mobile: el badge de disponibilidad y los links están ocultos,
 * solo se ven en md: en adelante. (En la próxima fase añadimos un
 * menú hamburguesa para mobile.)
 */
export function Navbar() {
  const pathname = usePathname();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        "border-b border-border/50",
        "bg-bg/80 backdrop-blur-md"
      )}
    >
      <Container size="xl">
        <nav className="flex h-16 items-center justify-between">
          {/* Logo / Nombre */}
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-sm font-medium"
          >
            <span className="text-fg">{SITE_CONFIG.name}</span>
            <span className="hidden text-muted-fg sm:inline">
              · {SITE_CONFIG.title}
            </span>
          </Link>

          {/* Navegación + Status + Toggle */}
          <div className="flex items-center gap-2 md:gap-6">
            {/* Links de navegación — solo desktop */}
            <ul className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-sm transition-colors",
                        isActive
                          ? "text-fg"
                          : "text-muted-fg hover:text-fg"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Status badge — solo desktop */}
            {SITE_CONFIG.status.available && (
              <Badge
                variant="default"
                pulse
                className="hidden lg:inline-flex"
              >
                Disponible
              </Badge>
            )}

            {/* Theme toggle — siempre visible */}
            <ThemeToggle />
          </div>
        </nav>
      </Container>
    </header>
  );
}