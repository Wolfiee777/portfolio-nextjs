import Link from 'next/link'

const proyectos = [
  { id: 'tetris',      nombre: 'Tetris',      descripcion: 'Juego de Tetris clásico con React y useReducer.',      url: 'https://tetris-react-beta.vercel.app',           emoji: '🟦' },
  { id: 'ajedrez',     nombre: 'Ajedrez',     descripcion: 'Ajedrez completo con movimientos válidos por pieza.',   url: 'https://ajedrez-react-seven.vercel.app',         emoji: '♟️' },
  { id: 'sokoban',     nombre: 'Sokoban',     descripcion: 'Puzzle de empujar cajas con 4 niveles de dificultad.', url: 'https://sokoban-react.vercel.app',               emoji: '📦' },
  { id: 'minesweeper', nombre: 'Minesweeper', descripcion: 'Buscaminas con detección en cadena y banderas.',       url: 'https://minesweeper-react-gamma.vercel.app',     emoji: '💣' },
  { id: 'breakout',    nombre: 'Breakout',    descripcion: 'Rompe ladrillos con física de rebote y vidas.',        url: 'https://breakout-react.vercel.app',              emoji: '🧱' },
  { id: 'pacman',      nombre: 'Pac-Man',     descripcion: 'Pac-Man con fantasmas que persiguen al jugador.',      url: 'https://pacman-react-tawny.vercel.app',          emoji: '👻' },
]

export default function Proyectos() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <h1>Mis proyectos</h1>
      <p style={{ color: '#888', marginBottom: 32 }}>Juegos construidos con React y desplegados en Vercel.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
        {proyectos.map(p => (
          <div key={p.id} style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            borderRadius: 12,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}>
            <span style={{ fontSize: 36 }}>{p.emoji}</span>
            <h2 style={{ margin: 0, fontSize: 20 }}>{p.nombre}</h2>
            <p style={{ margin: 0, color: '#888', fontSize: 14, flex: 1 }}>{p.descripcion}</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link href={`/proyectos/${p.id}`} style={{
                background: '#333',
                color: '#fff',
                padding: '8px 16px',
                borderRadius: 6,
                textDecoration: 'none',
                fontSize: 14,
              }}>
                Ver más
              </Link>
              <a href={p.url} target="_blank" style={{
                background: '#fff',
                color: '#111',
                padding: '8px 16px',
                borderRadius: 6,
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: 'bold',
              }}>
                Jugar →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


