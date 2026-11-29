import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="es">
      <Head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.svg" />
        {/* El menú es negro: la barra del navegador móvil lo continúa */}
        <meta name="theme-color" content="#0A0A0A" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
