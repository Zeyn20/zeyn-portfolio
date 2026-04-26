import { ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcon";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { ButtonLink, ButtonExternal } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

/**
 * Sección Hero del home.
 *
 * Estructura:
 * - Status badge (disponible)
 * - Saludo + nombre/alias
 * - Bio corta
 * - CTAs (proyectos + GitHub)
 */
export function Hero() {
  return (
    <Container size="lg" as="section" className="py-24 md:py-32">
      <div className="max-w-3xl">
        {/* Status badge */}
        {SITE_CONFIG.status.available && (
          <Badge variant="default" pulse className="mb-8">
            <span className="font-mono">{SITE_CONFIG.status.label}</span>
          </Badge>
        )}

        {/* Saludo + nombre */}
        <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
          Hola, soy{" "}
          <span className="text-accent">{SITE_CONFIG.alias}</span>.
        </h1>

        {/* Tagline */}
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-fg md:text-xl">
          {SITE_CONFIG.shortBio}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="/proyectos" variant="primary" size="lg">
            Ver proyectos
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>

          <ButtonExternal
            href={SOCIAL_LINKS.github}
            variant="secondary"
            size="lg"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </ButtonExternal>
        </div>

        {/* Microcopy de identidad */}
        <p className="mt-8 font-mono text-sm text-muted-fg">
          {SITE_CONFIG.fullName} · {SITE_CONFIG.location}
        </p>
      </div>
    </Container>
  );
}