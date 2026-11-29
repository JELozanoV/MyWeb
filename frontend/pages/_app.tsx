import '../styles/globals.css'
import { Barlow, Barlow_Condensed, Barlow_Semi_Condensed } from 'next/font/google'
import { LocaleProvider } from '../src/context/LocaleContext'
import SmoothScroll from '../components/ui/SmoothScroll'

import type { AppProps } from 'next/app'

// Fuentes autoalojadas por Next (sin petición bloqueante a Google Fonts).
// Se exponen como variables CSS que consume tailwind.config.js.
// Familia Barlow (de estilo DIN) en tres anchos: condensada para títulos,
// semicondensada para la interfaz (menú, botones, metadatos) y normal para texto.
const fontSans = Barlow({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' })
const fontDisplay = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display', display: 'swap' })
const fontUi = Barlow_Semi_Condensed({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-ui', display: 'swap' })

export default function App({ Component, pageProps }: AppProps) {
  return (
    <LocaleProvider>
      <SmoothScroll>
        <div className={`${fontSans.variable} ${fontDisplay.variable} ${fontUi.variable} font-sans`}>
          <Component {...pageProps} />
        </div>
      </SmoothScroll>
    </LocaleProvider>
  )
}
