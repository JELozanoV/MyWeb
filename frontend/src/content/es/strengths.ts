import type { StrengthsContent } from '../types'

// Lo que aporto a un equipo: pensado para reclutadores y empresas, no para clientes
export const strengths: StrengthsContent = {
  title: 'Qué aporto a un equipo',
  description: 'Puedo llevar una funcionalidad de punta a punta: modelar los datos, construir la API y entregar la interfaz, con pruebas y cuidando el rendimiento.',
  ctaTitle: '¿Buscas a alguien para tu equipo?',
  ctaText: 'Cuéntame sobre el rol y conversamos.',
  cta: 'Hablemos',
  items: [
    {
      icon: 'web',
      title: 'Frontend de producto',
      description: 'Interfaces en React y Next.js con TypeScript, accesibles, rápidas y fáciles de mantener para el equipo.',
      features: [
        'Componentes reutilizables y tipados',
        'Diseño adaptable a móvil y escritorio',
        'Accesibilidad'
      ]
    },
    {
      icon: 'api',
      title: 'Backend y datos',
      description: 'APIs en Node.js y Express o Python y FastAPI, sobre PostgreSQL o MongoDB.',
      features: [
        'Modelado de bases de datos',
        'Autenticación, roles y permisos',
        'Integración con servicios de terceros'
      ]
    },
    {
      icon: 'ai',
      title: 'IA aplicada',
      description: 'Funciones con modelos de OpenAI, Gemini o Claude dentro del producto, conectadas a datos reales.',
      features: [
        'Asistentes con el contexto del negocio',
        'Recomendaciones para equipos',
        'Automatización de tareas repetitivas'
      ]
    },
    {
      icon: 'speed',
      title: 'Calidad y rendimiento',
      description: 'Pruebas automáticas y mejoras sobre código que ya está en producción.',
      features: [
        'Pruebas de reglas de negocio y en navegador real',
        'Velocidad de carga y Core Web Vitals',
        'Actualización de dependencias y migraciones'
      ]
    }
  ]
}
