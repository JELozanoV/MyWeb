import { useContent } from '../src/hooks/useContent';
import SectionHeading from './ui/SectionHeading';
import { RevealGroup, RevealItem } from './ui/Reveal';

// Un cargo sigue vigente si su fecha de fin no lleva año ("Actualidad" / "Present");
// "2025" o "Nov 2026" son cargos terminados
const isCurrent = (endDate: string) => !/\d{4}/.test(endDate);

/**
 * Trayectoria como una tabla de tiempos de carrera: posición, cargo y empresa,
 * y periodo en rótulo de interfaz. Los cargos vigentes llevan una franja de color a la
 * izquierda. Numerar tiene sentido aquí porque es una secuencia real.
 */
export default function Experience() {
  const { experience, ui } = useContent();

  return (
    <section id="experience" className="dark section-padding cut-top">
      <div className="mx-auto max-w-6xl container-padding">
        <SectionHeading title={ui.sections.experience} />

        <RevealGroup className="border-b border-line" stagger={0.08}>
          {experience.map((exp, index) => {
            const current = isCurrent(exp.endDate);
            return (
              // Índice como clave: el texto cambia con el idioma y remontaría la fila
              <RevealItem
                key={index}
                className="relative grid grid-cols-[2.75rem_1fr] gap-x-4 gap-y-3 border-t border-line py-7 pl-5 md:grid-cols-[4rem_1fr_auto] md:gap-x-8 md:py-9 md:pl-7"
              >
                {current && <span aria-hidden className="absolute bottom-7 left-0 top-7 w-1 bg-accent md:bottom-9 md:top-9" />}

                <span
                  className={`font-display text-4xl font-extrabold leading-none tabular-nums md:text-5xl ${
                    current ? 'text-accent-fg' : 'text-muted'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h3 className="text-2xl uppercase md:text-3xl">{exp.position}</h3>
                  <p className="label mt-2 text-accent-fg">{exp.company}</p>
                  <p className="mt-4 max-w-3xl">{exp.description}</p>
                </div>

                <span className="col-start-2 label tabular-nums text-muted md:col-start-auto md:pt-1.5 md:text-right">
                  {exp.startDate === exp.endDate ? exp.startDate : `${exp.startDate} – ${exp.endDate}`}
                </span>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
