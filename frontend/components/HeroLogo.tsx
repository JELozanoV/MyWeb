import { useEffect, useId, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useContent } from '../src/hooks/useContent';
import { useMediaQuery } from '../src/hooks/useMediaQuery';
import { TechIcon, getTechBrandColor } from '../src/utils/getTechIcon';

import { FACET_J, FACET_L, LOGO_TRANSFORM, PATH_J, PATH_L } from './ui/LogoMark';

gsap.registerPlugin(useGSAP);

// viewBox con margen alrededor de las letras: el SVG recorta lo que queda fuera,
// así la pasada entra desde el borde del marco y no cruza sobre el titular.
const VIEW_BOX = '0 4 174 122';
// Centro del logo en el viewBox: origen del "aterrizaje"
const LOGO_ORIGIN = '87 65';

// Momento de entrada (ms) de cada letra; la L sigue a la J como en una pasada
const LETTERS = [
  { key: 'j', d: PATH_J, facet: FACET_J, delay: 150 },
  { key: 'l', d: PATH_L, facet: FACET_L, delay: 270 },
];
// Copias fantasma detrás de cada letra (la estela)
const GHOSTS = [1, 2, 3];
// Líneas de velocidad que cruzan detrás: altura (y), largo y retraso (ms)
const SPEED_LINES = [
  { y: 30, width: 70, delay: 60 },
  { y: 48, width: 110, delay: 0 },
  { y: 66, width: 90, delay: 110 },
  { y: 84, width: 60, delay: 40 },
  { y: 100, width: 80, delay: 150 },
];

// La pasada de entrada (CSS) termina hacia 1.5 s; luego el logo queda quieto
// HOLD_S segundos y arranca la intro. Antes de eso el clic se ignora.
const ENTRANCE_S = 1.5;
const HOLD_S = 2;

/*
 * Intro de páginas, como el arranque de una película de cómic: pasan viñetas
 * con cada tecnología del stack, cada vez más rápido, y al final aterriza el JL.
 * Las páginas son HTML (el giro 3D va en ellas); el logo es SVG y solo se anima
 * en 2D, porque un transform 3D sobre el SVG lo rasteriza y se pixela.
 */
// Duración de cada página: empieza en FLIP_START y se acelera hasta FLIP_MIN
const FLIP_START = 0.26;
const FLIP_MIN = 0.07;
const FLIP_ACCEL = 0.86;

// Colores de las páginas (paleta de marca + blanco y negro), en ciclo.
// `brand`: el ícono va con su color de marca (solo sobre negro, donde todos se leen).
const PAGE_THEMES = [
  { bg: '#0A0A0A', fg: '#5AF98E', brand: true },
  { bg: '#5AF98E', fg: '#0A0A0A', brand: false },
  { bg: '#4C190F', fg: '#FFFFFF', brand: false },
  { bg: '#FFFFFF', fg: '#0A0A0A', brand: false },
  { bg: '#97B7BF', fg: '#0A0A0A', brand: false },
  { bg: '#357209', fg: '#FFFFFF', brand: false },
  { bg: '#B6BCA0', fg: '#0A0A0A', brand: false },
];

/** true si un color hex es tan oscuro que desaparece sobre negro (Next.js, GitHub…). */
function isDarkColor(hex: string) {
  const value = hex.replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(value)) return false;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
}

interface Page {
  name: string;
  iconKey: string;
  area: string;
}

/** Una viñeta: color de la paleta, ícono gigante recortado, nombre y número de página. */
function StackPage({ page, index, total }: { page: Page; index: number; total: number }) {
  const theme = PAGE_THEMES[index % PAGE_THEMES.length];
  const brandColor = getTechBrandColor(page.iconKey);
  const iconColor = theme.brand && !isDarkColor(brandColor) ? brandColor : theme.fg;

  return (
    <div className="jl-page invisible absolute inset-0 overflow-hidden" style={{ background: theme.bg, color: theme.fg }}>
      {/* Trama de puntos de impresión de cómic */}
      <div
        className="absolute inset-0 opacity-[0.13]"
        style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1.6px)', backgroundSize: '7px 7px' }}
      />
      {/* Ícono gigante, recortado por el borde derecho como un primer plano */}
      <span className="absolute -right-[10%] top-1/2 -translate-y-1/2 leading-none" style={{ fontSize: '64cqw', color: iconColor }}>
        <TechIcon iconKey={page.iconKey} style={{ width: '1em', height: '1em' }} />
      </span>
      {/* Marco de viñeta */}
      <div className="absolute inset-[4%] border-current" style={{ borderWidth: '0.7cqw' }} />
      {/* Caja de leyenda de cómic: el fondo de la página tapa el ícono detrás del texto.
          Son span y no p: la regla global de p pondría el texto en color muted. */}
      <div className="absolute bottom-[10%] left-[8%] max-w-[84%]" style={{ background: theme.bg, padding: '1.2cqw 1.6cqw 0.6cqw' }}>
        <span className="label block" style={{ fontSize: '2.8cqw' }}>
          {page.area} · {String(index + 1).padStart(2, '0')}/{total}
        </span>
        <span className="mt-[1cqw] block font-display font-extrabold uppercase leading-[0.85]" style={{ fontSize: '14cqw' }}>
          {page.name}
        </span>
      </div>
    </div>
  );
}

/**
 * Pieza visual del hero: el logo JL entra como una moto en una pasada (la J y
 * luego la L, con estela y líneas de velocidad), frena con un leve rebote y las
 * facetas destellan. La entrada es CSS (`.logo-*` en globals.css), así que se
 * pinta antes de hidratar. Después queda quieto HOLD_S segundos y se reproduce
 * la intro de páginas del stack (timeline de GSAP); al hacer clic (o Enter) se
 * repite. Fuera de eso solo se desplaza un poco hacia el cursor. Los colores
 * del logo salen de `--logo-from` / `--logo-to`.
 */
export default function HeroLogo() {
  const { labels, skills } = useContent();
  const baseId = useId();
  const gradientId = `${baseId}-gradient`;
  const fadeId = `${baseId}-fade`;
  const maskId = `${baseId}-mask`;
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const rootRef = useRef<HTMLButtonElement>(null);
  // Mientras corre la intro (o la entrada) se ignoran los clics
  const busy = useRef(false);
  const ready = useRef(false);

  // Páginas en orden de área; la IA va al final, justo antes del logo
  const areas = [
    { title: skills.frontendTitle, techs: skills.frontend },
    { title: skills.backendTitle, techs: skills.backend },
    { title: skills.databaseTitle, techs: skills.database },
    { title: skills.toolsTitle, techs: skills.tools },
    { title: skills.aiTitle, techs: skills.ai },
  ];
  const pages: Page[] = areas.flatMap(({ title, techs }) =>
    techs.map((tech) => ({ name: tech.name, iconKey: tech.iconKey, area: title })),
  );

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 70, damping: 16 });
  const y = useSpring(pointerY, { stiffness: 70, damping: 16 });
  // Un leve giro acompaña al desplazamiento horizontal
  const rotate = useSpring(useMotionValue(0), { stiffness: 70, damping: 16 });
  // Al pasar el mouse el logo se adelanta un poco: pista de que se puede clicar
  const scale = useSpring(1, { stiffness: 260, damping: 20 });

  // Desplazamiento hacia el cursor (solo con mouse y sin "reducir movimiento")
  useEffect(() => {
    if (prefersReducedMotion || !canHover) return;

    const handlePointerMove = (event: PointerEvent) => {
      const dx = (event.clientX / window.innerWidth) * 2 - 1;
      const dy = (event.clientY / window.innerHeight) * 2 - 1;
      // Unidades del viewBox (174 de ancho): unos pocos px en pantalla
      pointerX.set(dx * 5);
      pointerY.set(dy * 3);
      rotate.set(dx * 1.5);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [prefersReducedMotion, canHover, pointerX, pointerY, rotate]);

  // Reproduce la intro; la define useGSAP (contextSafe) para que se limpie al desmontar
  const playIntroRef = useRef<() => void>(() => {});

  useGSAP(
    (_context, contextSafe) => {
      const playIntro = contextSafe!(() => {
        if (busy.current) return;
        busy.current = true;

        const pageEls = gsap.utils.toArray<HTMLElement>('.jl-page');
        if (pageEls.length === 0) {
          busy.current = false;
          return;
        }
        const lastPage = pageEls[pageEls.length - 1];
        const reset = () => {
          gsap.set(pageEls, { clearProps: 'transform,opacity,visibility' });
          gsap.set('.jl-land', { clearProps: 'transform' });
          busy.current = false;
        };

        // "Reducir movimiento": sin páginas que giren, un fundido a la última y de vuelta
        if (prefersReducedMotion) {
          gsap
            .timeline({ onComplete: reset })
            .fromTo(lastPage, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 })
            .to(lastPage, { autoAlpha: 0, duration: 0.3 }, '+=1.4');
          return;
        }

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: reset });

        // El logo toma impulso antes de que lo tape la primera página
        tl.to('.jl-land', { scale: 0.9, svgOrigin: LOGO_ORIGIN, duration: 0.25, ease: 'power2.in' }, 0);

        // Pasan las páginas: cada una entra girando desde el lomo, inclinada como
        // el logo, y cada vez más rápido
        let at = 0.12;
        pageEls.forEach((page, index) => {
          const duration = Math.max(FLIP_MIN, FLIP_START * FLIP_ACCEL ** index);
          tl.fromTo(
            page,
            { autoAlpha: 1, rotationY: -80, xPercent: 22, skewX: -10, transformOrigin: '0% 50%' },
            { rotationY: 0, xPercent: 0, skewX: 0, duration: duration * 1.1, immediateRender: false },
            at,
          );
          at += duration;
        });
        tl.addLabel('land', at + 0.12);

        // La última página sale barrida y el JL aterriza con un rebote y el destello de facetas
        tl.set(pageEls.slice(0, -1), { autoAlpha: 0 }, 'land')
          .set('.jl-land', { scale: 1.2, svgOrigin: LOGO_ORIGIN }, 'land')
          .to(lastPage, { xPercent: -110, skewX: -10, duration: 0.4, ease: 'power3.in' }, 'land')
          .to('.jl-land', { scale: 1, duration: 0.7, ease: 'back.out(2.2)' }, 'land+=0.28')
          .fromTo('.jl-flash', { opacity: 0 }, { opacity: 0.95, duration: 0.12, yoyo: true, repeat: 1 }, 'land+=0.42');
      });
      playIntroRef.current = playIntro;

      // El clic se habilita al terminar la entrada; la intro arranca sola
      // HOLD_S segundos después (con "reducir movimiento", no arranca sola)
      const enable = gsap.delayedCall(prefersReducedMotion ? 0 : ENTRANCE_S, () => {
        ready.current = true;
      });
      const autoplay = prefersReducedMotion ? null : gsap.delayedCall(ENTRANCE_S + HOLD_S, playIntro);
      return () => {
        enable.kill();
        autoplay?.kill();
        ready.current = false;
        busy.current = false;
      };
    },
    { scope: rootRef, dependencies: [prefersReducedMotion], revertOnUpdate: true },
  );

  const handleClick = () => {
    if (ready.current) playIntroRef.current();
  };

  const handleHover = (hovering: boolean) => {
    if (canHover && !prefersReducedMotion) scale.set(hovering ? 1.04 : 1);
  };

  const fill = `url(#${gradientId})`;

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={handleClick}
      onPointerEnter={() => handleHover(true)}
      onPointerLeave={() => handleHover(false)}
      aria-label={labels.heroLogo}
      className="relative block aspect-[174/122] w-full cursor-pointer"
    >
      <svg viewBox={VIEW_BOX} aria-hidden className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--logo-from)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--logo-to)' }} />
          </linearGradient>
          {/* Borde izquierdo difuminado: la pasada entra desde el marco sin un corte seco */}
          <linearGradient id={fadeId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" />
            <stop offset="0.08" stopColor="#fff" />
          </linearGradient>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="4" width="174" height="122">
            <rect x="0" y="4" width="174" height="122" fill={`url(#${fadeId})`} />
          </mask>
        </defs>

        <g mask={`url(#${maskId})`}>
          {/* Líneas de velocidad detrás del logo */}
          {SPEED_LINES.map((line) => (
            <rect
              key={line.y}
              className="logo-speed-line"
              x={-10}
              y={line.y}
              width={line.width}
              height={1.6}
              style={{ animationDelay: `${line.delay}ms` }}
            />
          ))}

          {/* Respuesta al cursor, con origen fijo en el centro del logo */}
          <motion.g style={{ x, y, rotate, scale, transformBox: 'view-box', transformOrigin: '87px 65px' }}>
            {/* Grupo que anima GSAP en el aterrizaje (escala 2D dentro del SVG) */}
            <g className="jl-land">
              <g transform={LOGO_TRANSFORM}>
                {/* Sombra desplazada: aparece cuando el logo ya frenó */}
                <g className="logo-shadow" transform="translate(5 5)">
                  <path d={PATH_J} />
                  <path d={PATH_L} />
                </g>

                {LETTERS.map((letter) => (
                  <g key={letter.key}>
                    {/* Estela: copias que llegan con retraso y se recogen en la letra */}
                    {GHOSTS.map((ghost) => (
                      <g
                        key={ghost}
                        className="logo-ghost"
                        style={{
                          animationDelay: `${letter.delay + ghost * 45}ms`,
                          ['--ghost-opacity' as string]: 0.5 - ghost * 0.12,
                        }}
                      >
                        <path d={letter.d} fill={fill} />
                      </g>
                    ))}

                    <g className="logo-letter" style={{ animationDelay: `${letter.delay}ms` }}>
                      <path d={letter.d} fill={fill} />
                      <path
                        className="logo-facet"
                        d={letter.facet}
                        fill="#fff"
                        style={{ animationDelay: `${letter.delay + 820}ms` }}
                      />
                    </g>
                  </g>
                ))}

                {/* Destello de facetas al aterrizar tras la intro (las de arriba
                    tienen una animación CSS que fija su opacidad) */}
                <g className="jl-flash" fill="#fff" opacity={0}>
                  <path d={FACET_J} />
                  <path d={FACET_L} />
                </g>
              </g>
            </g>
          </motion.g>
        </g>
      </svg>

      {/* Páginas de la intro: encima del logo, ocultas hasta que corre la timeline */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden text-left [container-type:inline-size]"
        style={{ perspective: '900px' }}
      >
        {pages.map((page, index) => (
          // Índice como clave: el área cambia con el idioma y remontaría la página
          <StackPage key={index} page={page} index={index} total={pages.length} />
        ))}
      </div>
    </button>
  );
}
