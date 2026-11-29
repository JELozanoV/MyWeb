import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import { useLocale } from '../src/context/LocaleContext';
import { useContent } from '../src/hooks/useContent';
import { useScrollToSection } from '../src/hooks/useScrollToSection';

// Nombres propios: iguales en los dos idiomas
const STACK = ['Next.js', 'React', 'Tailwind CSS', 'Motion', 'Lenis'];
const TYPEFACE = 'Barlow';
const BUILD_DATE = process.env.NEXT_PUBLIC_BUILD_DATE;

const linkClass = 'label inline-flex items-center gap-1.5 text-fg transition-colors hover:text-accent-fg';

/**
 * Footer como página de créditos de un cómic: quién lo hizo, con qué y cuándo
 * se actualizó, con líneas de puntos entre la etiqueta y el valor.
 */
export default function Footer() {
  const { locale } = useLocale();
  const { personal, ui } = useContent();
  const scrollToSection = useScrollToSection();
  const { credits } = ui.footer;

  const updated = BUILD_DATE
    ? new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(BUILD_DATE))
    : null;

  const rows = [
    { label: credits.design, value: personal.name },
    { label: credits.builtWith, value: STACK.join(' · ') },
    { label: credits.typeface, value: TYPEFACE },
    ...(updated ? [{ label: credits.updated, value: updated }] : []),
  ];

  const socials = [
    { label: ui.contact.github, href: personal.github, external: true },
    { label: ui.contact.linkedin, href: personal.linkedin, external: true },
    { label: ui.contact.email, href: `mailto:${personal.email}`, external: false },
  ];

  return (
    <footer className="dark relative border-t border-line">
      <div className="mx-auto max-w-6xl container-padding">
        <h2 className="sr-only">{ui.footer.title}</h2>

        <dl className="py-12 md:py-16">
          {rows.map(({ label, value }) => (
            <div key={label} className="label flex flex-col gap-1 py-2 sm:flex-row sm:items-baseline sm:gap-3">
              <dt className="shrink-0 text-muted">{label}</dt>
              {/* Línea de puntos entre etiqueta y valor */}
              <span aria-hidden className="hidden min-w-8 flex-1 border-b-2 border-dotted border-line sm:block" />
              <dd className="text-fg sm:text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 py-5 container-padding">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map(({ label, href, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={linkClass}
                >
                  {label}
                  <FiArrowUpRight size={14} aria-hidden />
                </a>
              </li>
            ))}
          </ul>

          <button onClick={() => scrollToSection('hero')} className={linkClass}>
            <FiArrowUp size={14} aria-hidden />
            {ui.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
