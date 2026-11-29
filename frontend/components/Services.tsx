import type { IconType } from 'react-icons';
import { FiArrowRight, FiCpu, FiMonitor, FiServer, FiZap } from 'react-icons/fi';
import { useContent } from '../src/hooks/useContent';
import { useScrollToSection } from '../src/hooks/useScrollToSection';
import type { ServiceIcon } from '../src/content/types';
import SectionHeading from './ui/SectionHeading';
import Magnetic from './ui/Magnetic';
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal';

// Mosaico de piezas grandes y pequeñas alternadas por fila, sobre una retícula
// de filete compartido. Las grandes llevan más aire y título mayor.
const TILE_LAYOUT = ['md:col-span-2 lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'md:col-span-2 lg:col-span-4'];
const isLargeTile = (index: number) => index === 0 || index === 3;

// Ícono de cada servicio según la clave `icon` del contenido
const serviceIcons: Record<ServiceIcon, IconType> = {
  web: FiMonitor,
  api: FiServer,
  ai: FiCpu,
  speed: FiZap,
};

export default function Services() {
  const { services } = useContent();
  const scrollToSection = useScrollToSection();

  return (
    <section id="services" className="section-padding">
      <div className="mx-auto max-w-6xl container-padding">
        <SectionHeading title={services.title} description={services.description} />

        <RevealGroup className="rule-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6" stagger={0.08}>
          {services.items.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const large = isLargeTile(index);
            return (
              // Clave estable entre idiomas: con el título como clave, cambiar de
              // idioma remontaba las tarjetas y perdían su animación de entrada
              <RevealItem
                key={service.icon}
                className={`bg-bg p-6 md:p-8 ${large ? 'md:!p-10' : ''} ${TILE_LAYOUT[index] ?? 'lg:col-span-2'}`}
              >
                <span className="icon-block mb-6">
                  <Icon size={22} />
                </span>
                <h3 className={`uppercase ${large ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>{service.title}</h3>
                <p className={`mt-3 ${large ? 'max-w-xl md:text-lg' : ''}`}>{service.description}</p>
                <ul className={`mt-6 gap-x-8 ${large ? 'grid sm:grid-cols-2' : ''}`}>
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 border-t border-line py-2.5 text-sm text-fg">
                      <span aria-hidden className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-accent-fg" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Cierre de la sección: franja granate pegada al mosaico */}
        <Reveal delay={0.1}>
          <div className="dark flex flex-col items-start gap-6 !bg-brand-maroon p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <h3 className="text-3xl uppercase md:text-4xl">{services.ctaTitle}</h3>
              <p className="mt-2">{services.ctaText}</p>
            </div>
            <Magnetic className="relative inline-block shrink-0">
              <button onClick={() => scrollToSection('contact')} className="btn-primary">
                {services.cta}
                <FiArrowRight size={18} />
              </button>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
