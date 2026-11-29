import { useCallback } from 'react';
import { useLenis } from 'lenis/react';

// Alto del menú fijo (cambia entre móvil y escritorio) más un pequeño margen
const getNavOffset = () => (document.querySelector('header')?.offsetHeight ?? 100) + 16;

/**
 * Devuelve una función que desplaza la página hasta una sección por su id.
 * Usa Lenis si está activo; si no (p. ej. con "reducir movimiento"), salta
 * directo con el scroll nativo.
 */
export function useScrollToSection() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const element = document.getElementById(id);
      if (!element) return;

      if (lenis) {
        lenis.scrollTo(element, { offset: -getNavOffset() });
        return;
      }
      const top = element.getBoundingClientRect().top + window.scrollY - getNavOffset();
      window.scrollTo({ top });
    },
    [lenis]
  );
}
