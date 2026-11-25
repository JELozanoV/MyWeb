import type { IconType } from 'react-icons';
import { FiArrowRight, FiCheck, FiCpu, FiMonitor, FiServer, FiZap } from 'react-icons/fi';
import { useContent } from '../src/hooks/useContent';
import { useScrollToSection } from '../src/hooks/useScrollToSection';
import type { ServiceIcon } from '../src/content/types';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';
import Magnetic from './ui/Magnetic';
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal';

// Mosaico al estilo Apple: piezas grandes y pequeñas alternadas por fila. Las
// grandes llevan más aire, título mayor y un radio más amplio que las pequeñas.
const TILE_LAYOUT = [
  'md:col-span-2 lg:col-span-4 rounded-[2rem]',
  'lg:col-span-2',
  'lg:col-span-2',
  'md:col-span-2 lg:col-span-4 rounded-[2rem]',
];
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

        <RevealGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6" stagger={0.08}>
          {services.items.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const large = isLargeTile(index);
            return (
              // Clave estable entre idiomas: con el título como clave, cambiar de
              // idioma remontaba las tarjetas y perdían su animación de entrada
              <RevealItem key={service.icon} className={TILE_LAYOUT[index] ?? 'lg:col-span-2'}>
                {/* maxTilt 0: solo el brillo que sigue al cursor, sin inclinar */}
                <TiltCard className={`h-full ${large ? 'rounded-[2rem] md:!p-10' : ''}`} maxTilt={0}>
                  <div className="relative">
                    <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-accent-fg md:mb-6">
                      <Icon size={22} />
                    </span>
                    <h3 className={large ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'}>{service.title}</h3>
                    <p className={`mt-3 ${large ? 'max-w-xl md:text-lg' : ''}`}>{service.description}</p>
                    <ul className={`mt-5 gap-x-8 gap-y-2.5 ${large ? 'grid sm:grid-cols-2' : 'space-y-2.5'}`}>
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-fg/90">
                          <FiCheck size={16} className="mt-1 shrink-0 text-accent-fg" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Cierre de la sección: una franja sólida pegada al mosaico */}
        <Reveal className="mt-4" delay={0.1}>
          <div className="flex flex-col items-start gap-5 rounded-[2rem] bg-surface-2 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="relative">
              <h3 className="text-2xl md:text-3xl">{services.ctaTitle}</h3>
              <p className="mt-1.5">{services.ctaText}</p>
            </div>
            <Magnetic className="relative inline-block shrink-0">
              <button onClick={() => scrollToSection('contact')} className="btn-primary px-7 py-3.5 text-base">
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
