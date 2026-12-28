import { EDITIONS, type Route } from '../versions/registry'

interface Props {
  navigate: (route: Route) => void
}

export function IndexGallery({ navigate }: Props) {
  return (
    <main className="index-page">
      <header className="index-masthead">
        <h1 className="index-title">FIVE WAYS IN</h1>
        <p className="index-sub">Same CV · five spatial proposals · pick a number to enter</p>
      </header>

      <div className="index-grid">
        {EDITIONS.map((e) => (
          <a
            key={e.id}
            className="index-card keep-together"
            href={`?v=${e.id}`}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return
              event.preventDefault()
              navigate({ kind: 'edition', id: e.id })
            }}
          >
            <div className="index-card-art">
              <img src={e.image} alt="" />
              <span className="index-card-num" style={{ background: e.palette[2] }}>
                {e.number}
              </span>
            </div>
            <div className="index-card-body">
              <h2 className="index-card-name">{e.name}</h2>
              <p className="index-card-approach">{e.approach}</p>
              <p className="index-card-motion">{e.motion}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="index-legacy">
        <span>00 ORIGINAL — Three.js tile-flip backdrop</span>
        <a
          href="?v=0"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return
            event.preventDefault()
            navigate({ kind: 'legacy' })
          }}
        >
          OPEN 00 →
        </a>
      </div>
    </main>
  )
}
