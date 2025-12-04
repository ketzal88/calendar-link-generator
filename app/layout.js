import './globals.css'

export const metadata = {
  title: 'Generador de Eventos de Calendario',
  description: 'Crea links universales para tus webinars y emails',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}

