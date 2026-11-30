import { useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'motion/react';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import { useLocale } from '../src/context/LocaleContext';
import { useContent } from '../src/hooks/useContent';
import { useActiveSection } from '../src/hooks/useActiveSection';
import { useScrollToSection } from '../src/hooks/useScrollToSection';
import LogoMark from './ui/LogoMark';

// Secciones del menú, en el orden en que aparecen en la página.
// Cada id debe existir como clave en content/{locale}/nav.ts
const NAV_SECTIONS = ['strengths', 'projects', 'skills', 'experience', 'about', 'education', 'contact'] as const;
// Se observa también el hero para apagar el indicador al volver arriba
const OBSERVED_SECTIONS = ['hero', ...NAV_SECTIONS] as const;
const LOCALES = ['es', 'en'] as const;

// Celda de la franja superior: separada por filetes verticales
const cellClass = 'label flex h-full items-center gap-2 px-4 transition-colors sm:px-5';

/**
 * Menú en franjas: arriba el logo en un bloque sólido centrado, con el idioma
 * y la llamada a la acción en celdas a los lados; abajo (escritorio) los
 * enlaces centrados en mayúsculas. En móvil la franja de enlaces se abre como
 * un panel a pantalla completa.
 */
export default function Navbar() {
  const { locale, toggleLocale } = useLocale();
  const { nav, labels } = useContent();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeSection = useActiveSection(OBSERVED_SECTIONS);
  const scrollToSection = useScrollToSection();
  const { scrollYProgress } = useScroll();

  const goTo = (id: string) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  const localeToggle = (
    <button
      onClick={toggleLocale}
      aria-label={labels.nav.toggleLanguage}
      data-id="lang-toggle"
      className={`${cellClass} text-muted hover:text-fg`}
    >
      {LOCALES.map((code, i) => (
        <span key={code} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="h-3 w-px bg-line" />}
          <span className={code === locale ? 'text-fg' : undefined}>{code.toUpperCase()}</span>
        </span>
      ))}
    </button>
  );

  return (
    <header className="dark fixed inset-x-0 top-0 z-50 border-b border-line">
      {/* Franja superior */}
      <div className="relative flex h-14 items-stretch justify-between border-b border-line">
        {/* Izquierda: menú en móvil, idioma en escritorio */}
        <div className="flex items-stretch border-r border-line">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={labels.nav.toggleMenu}
            aria-expanded={isMenuOpen}
            className={`${cellClass} text-fg hover:text-accent-fg lg:hidden`}
          >
            {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
          <div className="hidden lg:flex">{localeToggle}</div>
        </div>

        {/* Logo en bloque sólido, centrado */}
        <button
          onClick={() => goTo('hero')}
          aria-label={labels.nav.home}
          className="absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center bg-brand-neon px-3 text-brand-ink transition-colors hover:bg-white"
        >
          <LogoMark className="h-8 w-12" />
        </button>

        {/* Derecha: idioma en móvil, llamada a la acción en escritorio */}
        <div className="flex items-stretch border-l border-line">
          <div className="flex lg:hidden">{localeToggle}</div>
          <button
            onClick={() => goTo('contact')}
            className={`${cellClass} hidden text-fg hover:bg-brand-neon hover:text-brand-ink lg:flex`}
          >
            {nav.cta}
            <FiArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Franja de enlaces (escritorio) */}
      <nav className="hidden h-11 lg:block">
        <ul className="flex h-full items-stretch justify-center">
          {NAV_SECTIONS.map((id) => {
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <button
                  onClick={() => goTo(id)}
                  aria-current={isActive ? 'true' : undefined}
                  className="label relative h-full px-5 text-fg transition-colors hover:text-accent-fg"
                >
                  {nav[id]}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      aria-hidden
                      className="absolute inset-x-5 bottom-0 h-[3px] bg-accent"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Progreso de lectura */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Menú móvil: panel a pantalla completa con los enlaces en grande */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full h-[calc(100svh-3.5rem)] overflow-y-auto bg-bg lg:hidden"
          >
            <ul className="divide-y divide-line border-b border-line">
              {NAV_SECTIONS.map((id) => (
                <li key={id}>
                  <button
                    onClick={() => goTo(id)}
                    aria-current={activeSection === id ? 'true' : undefined}
                    className={`flex w-full items-center justify-between px-6 py-4 font-display text-3xl font-extrabold uppercase transition-colors ${
                      activeSection === id ? 'text-accent-fg' : 'text-fg hover:text-accent-fg'
                    }`}
                  >
                    {nav[id]}
                    <FiArrowRight size={20} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <div className="p-6">
              <button onClick={() => goTo('contact')} className="btn-primary w-full">
                {nav.cta}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
