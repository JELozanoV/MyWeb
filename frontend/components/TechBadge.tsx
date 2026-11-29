import { motion } from 'motion/react';
import { TechIcon, hasTechIcon, getTechBrandColor } from '../src/utils/getTechIcon';

interface TechBadgeProps {
  name: string;
  level: string;
  iconKey: string;
}

const WHITES = ['#ffffff', 'white'];
const BLACKS = ['#181717', '#000000', '#1a1a1a', 'black'];

/** Insignia de tecnología: ícono con su color de marca + nombre siempre visible. */
export default function TechBadge({ name, level, iconKey }: TechBadgeProps) {
  const rawBrandColor = getTechBrandColor(iconKey).toLowerCase();
  // Las marcas blancas o negras toman el color del texto del bloque (claro u oscuro)
  // para no desaparecer sobre el fondo
  const brandColor =
    WHITES.includes(rawBrandColor) || BLACKS.includes(rawBrandColor) ? 'rgb(var(--fg))' : rawBrandColor;
  const isDisabled = level !== 'production';

  return (
    <motion.span
      className={`tech-badge ${isDisabled ? 'opacity-50' : ''}`}
      style={{ '--brand': brandColor } as React.CSSProperties}
      whileHover={{ y: -3, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
    >
      {hasTechIcon(iconKey) && (
        <TechIcon iconKey={iconKey} size={18} className="shrink-0" style={{ color: brandColor }} />
      )}
      {name}
    </motion.span>
  );
}
