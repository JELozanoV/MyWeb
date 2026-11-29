/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fecha del build: el footer la muestra como "Actualizado". Se fija al
  // compilar (en desarrollo, al arrancar el servidor), así que no queda vieja.
  env: {
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString(),
  },
}

module.exports = nextConfig
