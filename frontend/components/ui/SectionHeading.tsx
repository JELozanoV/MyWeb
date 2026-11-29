import Reveal from './Reveal';
import SplitWords from './SplitWords';

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

/**
 * Encabezado común de sección: título condensado en mayúsculas, revelado por
 * palabras, y descripción opcional. Sin etiqueta sobre el título: el título ya
 * dice de qué trata la sección.
 */
export default function SectionHeading({ title, description, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={`mb-10 md:mb-14 ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-4xl'}`}>
      <h2 className="text-5xl sm:text-6xl md:text-7xl">
        {/* key: al cambiar de idioma el título vuelve a animarse */}
        <SplitWords key={title} text={title} />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-2xl whitespace-pre-line text-base md:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
