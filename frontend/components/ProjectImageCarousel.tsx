import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { useContent } from '../src/hooks/useContent'

interface ProjectImageCarouselProps {
  images: string[]
  title: string
  large?: boolean
}

export default function ProjectImageCarousel({ images, title, large = false }: ProjectImageCarouselProps) {
  const { labels } = useContent()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showControls, setShowControls] = useState(false)
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null)

  const revealControls = useCallback(() => {
    setShowControls(true)
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    hideTimerRef.current = setTimeout(() => setShowControls(false), 4000)
  }, [])

  if (!images || images.length === 0) return null

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    revealControls()
  }

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    revealControls()
  }

  const goToImage = (index: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentIndex(index)
    revealControls()
  }

  return (
    <div
      className="group/carousel relative overflow-hidden cursor-pointer"
      onClick={revealControls}
    >
      {/* Carrusel de imágenes */}
      <div className="relative aspect-[19/10] bg-surface-2 overflow-hidden">
        <div
          className="flex w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={image} className="relative w-full h-full flex-shrink-0">
              <Image
                src={image}
                alt={`${title} - ${labels.carousel.image} ${index + 1}`}
                fill
                sizes={large ? '(max-width: 1152px) 100vw, 1152px' : '(max-width: 768px) 100vw, 576px'}
                // La imagen actual y sus vecinas se cargan ya; el resto, bajo demanda
                loading={Math.abs(index - currentIndex) <= 1 ? 'eager' : 'lazy'}
                className="object-contain object-center"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Controles de navegación - visibles al pasar el mouse o al tocar */}
      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className={`absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 bg-brand-neon flex items-center justify-center text-brand-ink transition-[opacity,background-color] duration-200 hover:bg-white group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto ${
              showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label={labels.carousel.previous}
          >
            <FiChevronLeft size={20} />
          </button>

          <button
            onClick={nextImage}
            className={`absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 bg-brand-neon flex items-center justify-center text-brand-ink transition-[opacity,background-color] duration-200 hover:bg-white group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto ${
              showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label={labels.carousel.next}
          >
            <FiChevronRight size={20} />
          </button>

          {/* Indicadores */}
          <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/80 px-3 py-2.5 transition-opacity duration-300 group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto ${
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}>
            {images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => goToImage(index, e)}
                className={`h-1 transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-brand-neon'
                    : 'w-4 bg-white/50 hover:bg-white'
                }`}
                aria-label={`${labels.carousel.goTo} ${index + 1}`}
              />
            ))}
          </div>

          {/* Contador de imágenes */}
          <div className={`label absolute top-0 right-0 bg-black/80 text-white px-3 py-1.5 tabular-nums transition-opacity duration-300 group-hover/carousel:opacity-100 ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}>
            {currentIndex + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  )
}