import { useEffect, useId } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useMediaQuery } from '../src/hooks/useMediaQuery';

import { FACET_J, FACET_L, LOGO_TRANSFORM, PATH_J, PATH_L } from './ui/LogoMark';

// viewBox con margen alrededor de las letras: el SVG recorta lo que queda fuera,
// así la pasada entra desde el borde del marco y no cruza sobre el titular.
const VIEW_BOX = '0 4 174 122';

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

/**
 * Pieza visual del hero: el logo JL entra como una moto en una pasada (la J y
 * luego la L, con estela y líneas de velocidad), frena con un leve rebote y las
 * facetas destellan. La entrada es CSS (`.logo-*` en globals.css), así que se
 * pinta antes de hidratar; después el logo queda quieto y solo se inclina hacia
 * el cursor. Los colores salen de `--logo-from` / `--logo-to` según el tema.
 */
export default function HeroLogo() {
  const gradientId = useId();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(pointerX, { stiffness: 70, damping: 16 });
  const rotateX = useSpring(pointerY, { stiffness: 70, damping: 16 });

  // Inclinación hacia el cursor (solo con mouse y sin "reducir movimiento")
  useEffect(() => {
    if (prefersReducedMotion || !canHover) return;

    const handlePointerMove = (event: PointerEvent) => {
      pointerX.set(((event.clientX / window.innerWidth) * 2 - 1) * 16);
      pointerY.set(-((event.clientY / window.innerHeight) * 2 - 1) * 12);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [prefersReducedMotion, canHover, pointerX, pointerY]);

  const fill = `url(#${gradientId})`;

  return (
    <div className="relative aspect-[174/122] w-full" style={{ perspective: 900 }}>
      <motion.div className="absolute inset-0" style={{ rotateX, rotateY }}>
        <svg viewBox={VIEW_BOX} className="h-full w-full [mask-image:linear-gradient(90deg,transparent,#000_8%)]">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: 'var(--logo-from)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--logo-to)' }} />
            </linearGradient>
          </defs>

          {/* Líneas de velocidad detrás del logo */}
          <g>
            {SPEED_LINES.map((line) => (
              <rect
                key={line.y}
                className="logo-speed-line"
                x={-10}
                y={line.y}
                width={line.width}
                height={1.6}
                rx={0.8}
                style={{ animationDelay: `${line.delay}ms` }}
              />
            ))}
          </g>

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
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
