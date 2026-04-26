"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Botón para alternar entre tema claro y oscuro.
 *
 * Usa next-themes para persistir la preferencia en localStorage.
 * El `mounted` check previene el hydration mismatch que ocurriría
 * porque el tema solo se conoce en el cliente, no en el servidor.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Mientras hidrata, renderiza un placeholder del mismo tamaño
  // para evitar layout shift.
  if (!mounted) {
    return (
      <div
        className={cn(
          "h-9 w-9 rounded-md",
          className
        )}
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-md",
        "border border-border text-fg",
        "transition-colors hover:bg-muted",
        "focus-visible:outline-none",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}