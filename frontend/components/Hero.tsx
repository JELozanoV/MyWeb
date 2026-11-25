import Image from 'next/image';
import { FiArrowRight, FiArrowDown, FiLinkedin } from 'react-icons/fi';
import { useContent } from '../src/hooks/useContent';
import { useScrollToSection } from '../src/hooks/useScrollToSection';
import HeroLogo from './HeroLogo';
import Magnetic from './ui/Magnetic';
import SplitWords from './ui/SplitWords';

export default function Hero() {
  const { personal, hero } = useContent();
  const scrollToSection = useScrollToSection();

  return (
    <section id="hero" className="relative flex items-center overflow-hidden lg:min-h-[min(100svh,960px)]">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-6 container-padding pb-16 pt-24 lg:gap-10 lg:pb-20 lg:pt-28 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative z-10">
          {/* Disponibilidad (decoración: solo aparece) */}
          <div className="animate-fade-in inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-sm text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-accent animate-pulse-dot" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            {hero.badge}
          </div>

          {/* Quién soy: lo primero que busca un reclutador */}
          <div className="animate-fade-in mt-6 flex items-center gap-3">
            <Image
              src={personal.avatarUrl}
              alt=""
              width={44}
              height={44}
              preload
              className="h-11 w-11 rounded-full border border-line object-cover"
            />
            <p className="text-sm leading-tight text-muted">
              <span className="block font-display text-base font-bold text-fg">{personal.name}</span>
              {personal.title}
            </p>
          </div>

          {/* key: al cambiar de idioma el titular vuelve a animarse.
              Va inclinado -10° como el logo (la firma visual del sitio) y ancho
              como un número de carrera; el origen abajo a la izquierda lo mantiene
              alineado con el resto del texto. */}
          <h1
            key={hero.titleStart}
            // El tamaño también depende del alto (vh) para que los botones no queden bajo el pliegue en portátiles
            className="slant type-wide mt-6 origin-bottom-left text-[clamp(2.1rem,min(5.6vw,8.8vh),4.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em]"
          >
            {/* Retrasos que se acortan: los tramos llegan como una ola */}
            <SplitWords text={hero.titleStart} immediate delay={0.1} />{' '}
            <SplitWords text={hero.titleHighlight} immediate delay={0.25} />{' '}
            <SplitWords text={hero.titleEnd} immediate delay={0.37} />
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-base text-muted sm:text-lg md:text-xl [--fade-distance:8px] [animation-delay:450ms]">
            {hero.description}
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3 [--fade-distance:6px] [animation-delay:560ms]">
            <Magnetic>
              <button onClick={() => scrollToSection('projects')} className="btn-primary px-7 py-3.5 text-base">
                {hero.ctaPrimary}
                <FiArrowRight size={18} />
              </button>
            </Magnetic>
            <Magnetic strength={0.2}>
              <button onClick={() => scrollToSection('contact')} className="btn-secondary px-7 py-3.5 text-base">
                {hero.ctaContact}
              </button>
            </Magnetic>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost py-3.5 text-base">
              <FiLinkedin size={18} />
              {hero.ctaLinkedin}
            </a>
          </div>
        </div>

        {/* Logo animado (botón: al hacer clic se "compila"): arriba del texto en
            móvil/tablet, a la derecha en escritorio */}
        <div
          className="order-first mx-auto -mb-6 w-44 sm:w-56 md:w-64 lg:order-none lg:mb-0 lg:w-full lg:max-w-[540px] lg:justify-self-end"
        >
          <HeroLogo />
        </div>
      </div>

      {/* Indicador de scroll */}
      <div
        aria-hidden
        className="animate-fade-in absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted lg:flex [animation-delay:1200ms]"
      >
        <span className="text-xs">{hero.scroll}</span>
        <FiArrowDown size={16} />
      </div>
    </section>
  );
}
