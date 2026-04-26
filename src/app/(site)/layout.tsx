import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/**
 * Layout compartido para todas las páginas públicas del sitio.
 *
 * Próximamente añadiremos:
 * - Skip-to-main link (accesibilidad)
 * - Page transitions (Framer Motion)
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}