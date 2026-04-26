import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcon";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";

/**
 * Footer minimalista del sitio.
 *
 * Contiene:
 * - Copyright con año dinámico
 * - Tagline corta
 * - Iconos de redes sociales (GitHub, LinkedIn, Email)
 * - Línea con el stack del sitio (humble brag honesto)
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border py-12">
      <Container size="xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Lado izquierdo: copyright + tagline */}
          <div className="space-y-2">
            <p className="text-sm text-fg">
              © {currentYear} {SITE_CONFIG.fullName}
              <span className="text-muted-fg"> · </span>
              <span className="font-mono text-muted-fg">
                {SITE_CONFIG.alias}
              </span>
            </p>
            <p className="text-xs text-muted-fg">
              {SITE_CONFIG.location}
            </p>
          </div>

          {/* Lado derecho: redes sociales */}
          <div className="flex items-center gap-2">
            <SocialIcon
              href={SOCIAL_LINKS.github}
              label="GitHub"
              icon={<GitHubIcon className="h-4 w-4" />}
            />
            <SocialIcon
              href={SOCIAL_LINKS.linkedin}
              label="LinkedIn"
              icon={<LinkedInIcon className="h-4 w-4" />}
            />
            <SocialIcon
              href={SOCIAL_LINKS.email}
              label="Email"
              icon={<Mail className="h-4 w-4" />}
              isEmail
            />
          </div>
        </div>

        {/* Stack info */}
        <div className="mt-8 border-t border-border pt-6">
          <p className="font-mono text-xs text-muted-fg">
            Hecho con Next.js, TypeScript y Tailwind. Deployed on Vercel.
          </p>
        </div>
      </Container>
    </footer>
  );
}

/**
 * Icono de red social del footer.
 * Si es email, no abre en pestaña nueva.
 */
function SocialIcon({
  href,
  label,
  icon,
  isEmail = false,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  isEmail?: boolean;
}) {
  const externalProps = isEmail
    ? {}
    : { target: "_blank", rel: "noopener noreferrer" };

  return (
    <a
      href={href}
      aria-label={label}
      {...externalProps}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-fg transition-colors hover:bg-muted hover:text-fg"
    >
      {icon}
    </a>
  );
}