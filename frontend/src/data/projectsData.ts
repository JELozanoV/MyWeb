/**
 * 📁 ARCHIVO PARA EDITAR LOS PROYECTOS
 *
 * Aquí puedes agregar, editar o eliminar proyectos.
 * Cada proyecto puede tener múltiples imágenes que se mostrarán en un carrusel.
 *
 * 📸 OPCIONES PARA IMÁGENES:
 *
 * 1. 📁 ARCHIVOS LOCALES (recomendado):
 *    - Sube imágenes a: portfolio/frontend/public/images/projects/
 *    - Ruta en código: '/images/projects/tu-imagen.jpg'
 *    - Ventajas: Rápido, funciona sin internet, control total
 *
 * 2. 🌐 URLs EXTERNAS:
 *    - Unsplash: https://images.unsplash.com/photo-xxx?w=800&h=600&fit=crop
 *    - Tu servidor: https://tu-dominio.com/images/imagen.jpg
 *    - Ventajas: No ocupa espacio en repo
 *
 * 📖 Lee el README: portfolio/frontend/public/images/projects/README.md
 *
 * Cuando tengas la base de datos lista, este archivo se puede eliminar
 * y los datos vendrán desde la API.
 */

import { projects as projectsES } from '../content/es/projects'
import { projects as projectsEN } from '../content/en/projects'

export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  urlRepo?: string
  urlDemo?: string
  coverImage?: string
  images?: string[]
  /** Herramienta interna: sin demo pública (se indica en la barra del navegador) */
  internal?: boolean
  /** Persona acreditada, con enlace a su perfil */
  credit?: { name: string; url: string }
  /** Texto alrededor del nombre acreditado; se obtiene de los archivos de traducción */
  creditText?: { before: string; after: string }
}

// 🎯 EDITA AQUÍ TUS PROYECTOS - El primero del arreglo es el que se muestra primero
export const projectsData: Project[] = [
  {
    id: 1,
    title: 'Retén+',
    description: '', // Se obtendrá de los archivos de traducción
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Claude API', 'Tailwind CSS', 'Vitest'],
    urlDemo: 'https://retenplus.vercel.app/',
    urlRepo: 'https://github.com/JELozanoV/reten-',
    // Capturas del demo publicado (perfiles demo, operador ficticio), escritorio y móvil
    images: [
      '/images/projects/reten-plus/portada.webp',
      '/images/projects/reten-plus/consola-lia.webp',
      '/images/projects/reten-plus/movil-consola.webp',
      '/images/projects/reten-plus/desempeno.webp',
      '/images/projects/reten-plus/equipo.webp',
      '/images/projects/reten-plus/coaching.webp',
      '/images/projects/reten-plus/movil-paneles.webp',
      '/images/projects/reten-plus/planes.webp',
      '/images/projects/reten-plus/perfiles.webp'
    ]
  },
  {
    id: 2,
    title: 'Inside Sales Academy',
    description: '', // Se obtendrá de los archivos de traducción
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Better Auth', 'Zod', 'Playwright', 'Vitest'],
    internal: true,
    credit: {
      name: 'María Colorado',
      url: 'https://www.linkedin.com/in/maria-angelica-colorado/'
    },
    // Solo capturas de ejemplo sin contenido interno: nada de lecciones, quizzes
    // ni paneles de gestión (son material de capacitación de la empresa)
    images: [
      '/images/projects/inside-sales-academy/portada.webp',
      '/images/projects/inside-sales-academy/02-home.webp',
      '/images/projects/inside-sales-academy/08-ranking.webp',
      '/images/projects/inside-sales-academy/movil-2.webp'
    ]
  }
]

// Mapeo de títulos a claves de traducción (content/{locale}/projects.ts)
const titleToKey: { [key: string]: keyof typeof projectsES } = {
  'Inside Sales Academy': 'insideSales',
  'Retén+': 'reten'
}

const getTranslatedCredit = (projectTitle: string, locale: string) => {
  const key = titleToKey[projectTitle]
  if (!key) return undefined
  return (locale === 'es' ? projectsES : projectsEN)[key]?.credit
}

const getTranslatedDescription = (projectTitle: string, locale: string): string => {
  const key = titleToKey[projectTitle]
  if (!key) return locale === 'es' ? 'Descripción no disponible' : 'Description not available'

  if (locale === 'es') {
    return projectsES[key]?.description || 'Descripción no disponible'
  }
  return projectsEN[key]?.description || 'Description not available'
}

// Devuelve los proyectos con la descripción en el idioma indicado.
// Si algún día vienen de la API (/api/projects), este es el punto a cambiar.
export const getProjects = (locale: string = 'es'): Project[] =>
  projectsData.map(project => ({
    ...project,
    description: getTranslatedDescription(project.title, locale),
    creditText: getTranslatedCredit(project.title, locale)
  }))
