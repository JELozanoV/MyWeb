import { useContent } from '../src/hooks/useContent';
import { TechIcon } from '../src/utils/getTechIcon';
import TechBadge from './TechBadge';
import SectionHeading from './ui/SectionHeading';
import Marquee from './ui/Marquee';
import { RevealGroup, RevealItem } from './ui/Reveal';

interface Tech {
  name: string;
  level: string;
  iconKey: string;
}

interface RouteProps {
  title: string;
  techs: Tech[];
  description?: string;
  /** Ruta destacada (fondo propio) */
  featured?: boolean;
}

/**
 * Una "ruta" del stack, a la manera de las rutas de aprendizaje de Platzi:
 * el nombre del área a la izquierda y sus tecnologías en orden, unidas por un
 * trazo, a la derecha.
 */
function Route({ title, techs, description, featured = false }: RouteProps) {
  return (
    <RevealItem
      className={`grid gap-5 py-8 md:grid-cols-[15rem_1fr] md:gap-10 ${
        featured ? 'mt-4 border-l-4 border-accent-fg bg-surface-2 px-6 md:px-10' : 'border-t border-line'
      }`}
    >
      <div>
        <h3 className="text-3xl uppercase md:text-4xl">{title}</h3>
        {description && <p className="mt-3 text-sm">{description}</p>}
      </div>
      <ul className="flex flex-wrap items-center gap-y-3 self-center">
        {techs.map((tech, index) => (
          <li key={tech.name} className="flex items-center">
            {index > 0 && <span aria-hidden className="mx-1.5 h-px w-4 bg-fg/40 md:w-6" />}
            <TechBadge name={tech.name} level={tech.level} iconKey={tech.iconKey} />
          </li>
        ))}
      </ul>
    </RevealItem>
  );
}

export default function Skills() {
  const { skills, ui } = useContent();

  // Logos de la cinta: una entrada por tecnología (sin repetir íconos).
  // Van primero las herramientas para que gane su nombre corto ("ChatGPT" y no "API ChatGPT").
  const marqueeTechs = [...skills.frontend, ...skills.backend, ...skills.database, ...skills.tools, ...skills.ai]
    .filter((tech, index, all) => all.findIndex((other) => other.iconKey === tech.iconKey) === index);

  const renderMarqueeRow = (techs: Tech[]) =>
    techs.map((tech) => (
      <span key={tech.iconKey} className="mx-7 flex items-center gap-3 text-muted">
        <TechIcon iconKey={tech.iconKey} size={24} />
        <span className="font-display text-xl font-bold uppercase">{tech.name}</span>
      </span>
    ));

  return (
    <section id="skills" className="section-padding">
      <div className="mx-auto max-w-6xl container-padding">
        <SectionHeading title={ui.sections.skills} />

        <RevealGroup>
          <Route title={skills.frontendTitle} techs={skills.frontend} />
          <Route title={skills.backendTitle} techs={skills.backend} />
          <Route title={skills.databaseTitle} techs={skills.database} />
          <Route title={skills.toolsTitle} techs={skills.tools} />
          <Route title={skills.aiTitle} techs={skills.ai} description={skills.aiDescription} featured />
        </RevealGroup>
      </div>

      {/* Cinta de logos a todo el ancho, dos filas en sentidos opuestos */}
      <div className="mt-10 space-y-5 md:mt-14">
        <Marquee duration={45}>{renderMarqueeRow(marqueeTechs)}</Marquee>
        <Marquee duration={55} reverse>
          {renderMarqueeRow([...marqueeTechs].reverse())}
        </Marquee>
      </div>
    </section>
  );
}
