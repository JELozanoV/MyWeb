// Fondo fijo del sitio: un brillo de color estático arriba (ver `.site-glow` en
// globals.css). Es solo CSS y no se anima: el movimiento se reserva para el logo.
export default function AnimatedBackground() {
  return (
    <div aria-hidden className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-bg">
      <div className="site-glow" />
    </div>
  );
}
