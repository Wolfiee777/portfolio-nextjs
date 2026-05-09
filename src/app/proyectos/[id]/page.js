import Link from 'next/link'

const proyectos = {
  tetris:      { nombre: 'Tetris',      emoji: '🟦', url: 'https://tetris-react-beta.vercel.app',       descripcion: 'Juego de Tetris clásico construido con React y useReducer para manejar el estado del juego. Incluye todas las piezas, rotación, detección de líneas completas y puntuación.', tecnologias: ['React', 'useReducer', 'useEffect', 'Vite', 'Vercel'] },
  ajedrez:     { nombre: 'Ajedrez',     emoji: '♟️', url: 'https://ajedrez-react-seven.vercel.app',    descripcion: 'Ajedrez completo con movimientos válidos para todas las piezas — peones, torres, alfiles, caballos, reina y rey. Turnos alternados entre blancas y negras.', tecnologias: ['React', 'useState', 'Vite', 'Vercel'] },
  sokoban:     { nombre: 'Sokoban',     emoji: '📦', url: 'https://sokoban-react.vercel.app',          descripcion: 'Puzzle clásico de empujar cajas hacia las metas. Incluye 4 niveles de dificultad creciente, contador de movimientos y botón de reinicio.', tecnologias: ['React', 'useReducer', 'useCallback', 'Vite', 'Vercel'] },
  minesweeper: { nombre: 'Minesweeper', emoji: '💣', url: 'https://minesweeper-react-gamma.vercel.app', descripcion: 'Buscaminas con tablero de 9x9 y 10 minas. Incluye revelado en cadena de celdas vacías, sistema de banderas con click derecho y detección de victoria.', tecnologias: ['React', 'useState', 'useCallback', 'Vite', 'Vercel'] },
  breakout:    { nombre: 'Breakout',    emoji: '🧱', url: 'https://breakout-react.vercel.app',         descripcion: 'Rompe ladrillos con física de rebote, 3 vidas, detección de colisiones por lado y puntuación. Usa Canvas con requestAnimationFrame para el loop del juego.', tecnologias: ['React', 'useRef', 'useEffect', 'Canvas', 'Vercel'] },
  pacman:      { nombre: 'Pac-Man',     emoji: '👻', url: 'https://pacman-react-tawny.vercel.app',     descripcion: 'Pac-Man con mapa completo, puntos, 4 fantasmas que persiguen al jugador y animación de boca. Construido con Canvas y requestAnimationFrame.', tecnologias: ['React', 'useRef', 'useEffect', 'Canvas', 'Vercel'] },
}

export default async function ProyectoDetalle({ params }) {
  const { id } = await params
  const proyecto = proyectos[id]

  if (!proyecto) return <p>Proyecto no encontrado</p>

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <Link href="/proyectos" style={{ color: '#888', textDecoration: 'none', fontSize: 14 }}>
        ← Volver a proyectos
      </Link>

      <div style={{ marginTop: 24 }}>
        <span style={{ fontSize: 48 }}>{proyecto.emoji}</span>
        <h1 style={{ margin: '8px 0' }}>{proyecto.nombre}</h1>
        <p style={{ color: '#888', lineHeight: 1.6 }}>{proyecto.descripcion}</p>

        <div style={{ margin: '24px 0' }}>
          <h3 style={{ marginBottom: 12 }}>Tecnologías</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {proyecto.tecnologias.map(t => (
              <span key={t} style={{
                background: '#222',
                border: '1px solid #333',
                borderRadius: 20,
                padding: '4px 12px',
                fontSize: 13,
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <a href={proyecto.url} target="_blank" style={{
          display: 'inline-block',
          background: '#fff',
          color: '#111',
          padding: '12px 28px',
          borderRadius: 8,
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: 16,
        }}>
          Jugar ahora →
        </a>
      </div>
    </div>
  )
}


