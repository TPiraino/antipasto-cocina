import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://antipastococina.com.ar'),
  title: {
    default: 'Antipasto Cocina | Catering, Eventos y Viandas en Quilmes',
    template: '%s | Antipasto Cocina',
  },
  description:
    'Servicio de catering, organizacion de eventos y viandas caseras en Quilmes y alrededores. Comida casera con amor para tus momentos especiales.',
  keywords: [
    'catering quilmes',
    'eventos quilmes',
    'viandas quilmes',
    'comida casera',
    'antipasto cocina',
  ],
  openGraph: {
    title: 'Antipasto Cocina | Catering, Eventos y Viandas en Quilmes',
    description:
      'Comida casera con amor para tus momentos especiales. Quilmes y alrededores.',
    type: 'website',
    locale: 'es_AR',
    siteName: 'Antipasto Cocina',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>): React.ReactElement {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} bg-cream antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
