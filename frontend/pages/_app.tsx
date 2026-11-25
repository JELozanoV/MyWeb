import '../styles/globals.css'
import { Archivo, Geist, Geist_Mono } from 'next/font/google'
import { LocaleProvider } from '../src/context/LocaleContext'
import { ThemeProvider } from '../src/context/ThemeContext'
import AnimatedBackground from '../components/AnimatedBackground'
import SmoothScroll from '../components/ui/SmoothScroll'

import type { AppProps } from 'next/app'

// Fuentes autoalojadas por Next (sin petición bloqueante a Google Fonts).
// Se exponen como variables CSS que consume tailwind.config.js.
// Archivo carga el eje de ancho (wdth) para los titulares anchos.
const fontSans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const fontDisplay = Archivo({ subsets: ['latin'], variable: '--font-display', display: 'swap', axes: ['wdth'] })
const fontMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <SmoothScroll>
          <div className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} font-sans`}>
            <AnimatedBackground />
            <Component {...pageProps} />
          </div>
        </SmoothScroll>
      </LocaleProvider>
    </ThemeProvider>
  )
}
