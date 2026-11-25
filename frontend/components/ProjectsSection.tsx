import { useId, useState } from 'react'
import Image from 'next/image'
import { FiArrowUpRight, FiChevronDown, FiGithub } from 'react-icons/fi'
import { useContent } from '../src/hooks/useContent'
import { useLocale } from '../src/context/LocaleContext'
import ProjectImageCarousel from './ProjectImageCarousel'
import SectionHeading from './ui/SectionHeading'
import { getProjects, Project } from '../src/data/projectsData'

// Dominio del demo para la barra del "navegador" (sin protocolo ni barra final)
const getHost = (url?: string) => (url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '')

interface ProjectCardProps {
  project: Project
  /** Tarjeta grande a todo el ancho */
  featured: boolean
}

function ProjectCard({ project, featured }: ProjectCardProps) {
  const { ui } = useContent()
  const hasCarousel = !!project.images && project.images.length > 0
  // La descripción es larga: se muestra recortada y se abre a petición
  const [expanded, setExpanded] = useState(false)
  const descriptionId = useId()

  // Dónde vive el proyecto: el dominio del demo o la nota de herramienta interna
  const location = project.urlDemo ? getHost(project.urlDemo) : project.internal ? ui.projects.internal : ''

  return (
    // Presentación de "producto": la captura domina y el texto va debajo, sobrio
    <article className="project-card">
      <div className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_40px_80px_-40px_rgb(0_0_0/0.45)]">
        {hasCarousel && <ProjectImageCarousel images={project.images!} title={project.title} large={featured} />}

        {!hasCarousel && project.coverImage && (
          <div className="relative aspect-[19/10] w-full overflow-hidden">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes={featured ? '(max-width: 1152px) 100vw, 1152px' : '(max-width: 768px) 100vw, 576px'}
              className="object-cover"
            />
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          {location && <p className="truncate font-mono text-sm text-muted">{location}</p>}
          <h3 className="mt-2 text-3xl md:text-5xl">{project.title}</h3>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.urlDemo && (
              <a href={project.urlDemo} target="_blank" rel="noopener noreferrer" className="btn-primary">
                {ui.projects.demo}
                <FiArrowUpRight size={16} />
              </a>
            )}
            {project.urlRepo && (
              <a href={project.urlRepo} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <FiGithub size={16} />
                {ui.projects.code}
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <p
            id={descriptionId}
            className={`whitespace-pre-line text-sm leading-relaxed md:text-lg ${
              expanded ? '' : 'max-h-36 overflow-hidden [mask-image:linear-gradient(#000_45%,transparent)]'
            }`}
          >
            {project.description}
          </p>
          <button
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls={descriptionId}
            className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-medium text-accent-fg hover:underline"
          >
            {expanded ? ui.projects.readLess : ui.projects.readMore}
            <FiChevronDown size={16} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
          </button>

          {/* Créditos: siempre visibles, fuera de la descripción colapsada */}
          {project.credit && project.creditText && (
            <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
              {project.creditText.before}{' '}
              <a
                href={project.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-fg underline decoration-accent/60 underline-offset-4 hover:decoration-current"
              >
                {project.credit.name}
              </a>
              {project.creditText.after}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

export default function ProjectsSection() {
  const { ui } = useContent()
  const { locale } = useLocale()
  const projects = getProjects(locale)

  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-6xl container-padding">
        <SectionHeading title={ui.sections.projects} />

        {/* Cada proyecto ocupa todo el ancho, el más reciente primero */}
        <div className="space-y-20 md:space-y-28">
          {/* Sin animación de entrada: es el bloque más grande de la página y
              ocultarlo hasta el scroll dejaba una pantalla vacía */}
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} featured />
          ))}
        </div>
      </div>
    </section>
  )
}
