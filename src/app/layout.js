import Link from 'next/link'

export const metadata = {
  title: 'Mi sitio Next.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, fontFamily: 'sans-serif', background: '#111', color: '#fff' }}>
        <nav style={{ padding: '16px 40px', background: '#222', display: 'flex', gap: 24 }}>
          <Link href="/" style={{ color: '#fff', textDecoration: 'none' }}>Inicio</Link>
          <Link href="/about" style={{ color: '#fff', textDecoration: 'none' }}>Sobre mí</Link>
          <Link href="/proyectos" style={{ color: '#fff', textDecoration: 'none' }}>Proyectos</Link>
        </nav>
        <main style={{ padding: 40 }}>
          {children}
        </main>
      </body>
    </html>
  )
}