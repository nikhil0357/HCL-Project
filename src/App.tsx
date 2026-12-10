import { useMemo, useState } from 'react'
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  matches,
  playerById,
  players,
  records,
  rivalries,
  seasons,
  teamById,
  teamByShort,
  teams,
  venues,
  type Team,
} from './data'

const navItems = [
  ['Discover', '/'],
  ['Teams', '/teams'],
  ['Players', '/players'],
  ['Matches', '/matches'],
  ['Rivalries', '/rivalries'],
  ['Records', '/records'],
  ['Legends', '/legends'],
]

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link className={`logo ${compact ? 'logo--compact' : ''}`} to="/" aria-label="BOUNDARY home">
      <svg className="logo__mark" viewBox="0 0 46 46" aria-hidden="true">
        <path d="M3 30C13 7 30 7 43 16C30 14 21 23 18 43C13 39 8 35 3 30Z" />
        <path d="M18 43C21 23 30 14 43 16" />
        <circle cx="30" cy="20" r="3" />
      </svg>
      <span>BOUNDARY</span>
    </Link>
  )
}

function Arrow({ direction = 'right' }: { direction?: 'right' | 'left' }) {
  return <span aria-hidden="true">{direction === 'right' ? '→' : '←'}</span>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    const items = [
      ...teams.map((team) => ({ label: team.name, meta: 'Franchise', to: `/teams/${team.id}` })),
      ...players.map((player) => ({ label: player.name, meta: player.role, to: `/players/${player.id}` })),
      ...matches.map((match) => ({ label: `${match.teamA} vs ${match.teamB}`, meta: `${match.season} match`, to: `/matches/${match.id}` })),
      ...seasons.map((season) => ({ label: `IPL ${season.year}`, meta: 'Season', to: `/seasons/${season.year}` })),
      ...venues.map((venue) => ({ label: venue.name, meta: 'Venue', to: `/venues/${venue.id}` })),
      ...rivalries.map((rivalry) => ({ label: `${rivalry.teamA} × ${rivalry.teamB}`, meta: 'Rivalry', to: `/rivalries/${rivalry.id}` })),
    ]
    return items.filter((item) => item.label.toLowerCase().includes(term)).slice(0, 8)
  }, [query])

  function submitSearch(event: React.FormEvent) {
    event.preventDefault()
    if (results[0]) {
      navigate(results[0].to)
      setSearchOpen(false)
      setQuery('')
    }
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo compact />
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
        <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Open global search">
            <span className="search-icon" aria-hidden="true" /> Search
          </button>
          <select className="season-select" aria-label="Select IPL season" defaultValue="2024" onChange={(event) => navigate(`/seasons/${event.target.value}`)}>
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
            <option>2021</option>
            <option>2020</option>
          </select>
        </div>
      </div>
      {searchOpen && (
        <div className="search-panel" role="dialog" aria-modal="true" aria-label="Global search">
          <form onSubmit={submitSearch}>
            <label htmlFor="global-search">Search the IPL universe</label>
            <div className="search-field">
              <input id="global-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Players, teams, matches, venues…" />
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">×</button>
            </div>
          </form>
          {query && (
            <div className="search-results">
              {results.length ? results.map((result) => (
                <Link key={result.to} to={result.to} onClick={() => { setSearchOpen(false); setQuery('') }}>
                  <span>{result.label}</span><small>{result.meta}</small><Arrow />
                </Link>
              )) : <p>No stories found for “{query}”. Try a team or player name.</p>}
            </div>
          )}
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo />
          <p>Where every inning has a story.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/teams">Franchises</Link>
          <Link to="/players">Player gallery</Link>
          <Link to="/matches">Match explorer</Link>
          <Link to="/seasons/2024">Season journey</Link>
        </div>
        <div>
          <h3>Discover</h3>
          <Link to="/rivalries">Rivalries</Link>
          <Link to="/records">Record book</Link>
          <Link to="/lab">Cricket lab</Link>
          <Link to="/venues">Venues</Link>
        </div>
        <div className="footer-note">
          <span>Demonstration archive</span>
          <p>This project uses a curated, static dataset for presentation. It is not a live scores service and should not be treated as an official statistical authority.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 BOUNDARY</span>
        <span>Built for the game. Designed for discovery.</span>
      </div>
    </footer>
  )
}

function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="page-intro">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      <p>{text}</p>
    </section>
  )
}

function TeamMark({ team, size = 'md' }: { team: Team; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <div className={`team-mark team-mark--${size}`} style={{ '--team': team.color, '--team-secondary': team.secondary } as React.CSSProperties}>
      <span>{team.short}</span>
    </div>
  )
}

function HomePage() {
  const [featured, setFeatured] = useState(0)
  const team = teams[featured]
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow eyebrow--light">The IPL universe, curated</span>
          <h1>THE IPL.<br />EVERY STORY.<br /><em>EVERY SEASON.</em></h1>
          <p>Explore the franchises, players, rivalries and unforgettable moments that make the Indian Premier League.</p>
          <div className="hero-actions">
            <Link className="button button--light" to="/teams">Explore the universe <Arrow /></Link>
            <Link className="text-link text-link--light" to="/seasons/2024">Discover 2024 <Arrow /></Link>
          </div>
        </div>
        <div className="hero-feature">
          <span>Featured moment</span>
          <strong>KKR complete a near-perfect 2024 campaign</strong>
          <p>Final · Chennai · 26 May</p>
        </div>
      </section>

      <section className="stat-band">
        <div><strong>17</strong><span>IPL seasons</span></div>
        <div><strong>10</strong><span>Franchises in 2024</span></div>
        <div><strong>1,100+</strong><span>Matches played</span></div>
        <div><strong>250K+</strong><span>Recorded runs</span></div>
        <div><strong>175*</strong><span>Highest individual score</span></div>
      </section>

      <section className="section section--cream">
        <div className="section-heading">
          <div>
            <span className="eyebrow">The franchise world</span>
            <h2>Ten identities.<br />One relentless tournament.</h2>
          </div>
          <p>Every franchise carries a geography, a philosophy and a chapter of IPL history. Move through the lineup to meet the teams that define the competition.</p>
        </div>
        <div className="featured-franchise">
          <div className="franchise-visual" style={{ '--team': team.color, '--team-secondary': team.secondary } as React.CSSProperties}>
            <span className="franchise-index">0{featured + 1}</span>
            <TeamMark team={team} size="lg" />
            <span className="franchise-city">{team.city}</span>
          </div>
          <div className="franchise-copy">
            <span className="eyebrow">Featured franchise</span>
            <h3>{team.name}</h3>
            <p>{team.note}</p>
            <dl>
              <div><dt>Titles</dt><dd>{team.titles}</dd></div>
              <div><dt>Founded</dt><dd>{team.founded}</dd></div>
              <div><dt>Home</dt><dd>{team.venue}</dd></div>
            </dl>
            <div className="franchise-nav">
              <button onClick={() => setFeatured((featured - 1 + teams.length) % teams.length)} aria-label="Previous franchise">←</button>
              <span>{featured + 1} / {teams.length}</span>
              <button onClick={() => setFeatured((featured + 1) % teams.length)} aria-label="Next franchise">→</button>
              <Link to={`/teams/${team.id}`}>Enter franchise <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark story-section">
        <div className="section-heading section-heading--light">
          <div><span className="eyebrow eyebrow--light">Latest stories</span><h2>Read the game<br />between the numbers.</h2></div>
          <Link className="text-link text-link--light" to="/lab">Enter the cricket lab <Arrow /></Link>
        </div>
        <div className="story-grid">
          <article className="story story--lead">
            <div className="story-number">01</div>
            <span>Batting evolution</span>
            <h3>The powerplay became a scoring phase—not a survival phase.</h3>
            <p>From cautious starts to first-over intent, the IPL changed how teams imagine the first six overs.</p>
            <Link to="/lab">Explore the data <Arrow /></Link>
          </article>
          <article className="story">
            <div className="story-number">02</div>
            <span>Rivalries</span>
            <h3>Why MI vs CSK became cricket’s modern derby.</h3>
            <Link to="/rivalries/mi-csk">Read the rivalry <Arrow /></Link>
          </article>
          <article className="story">
            <div className="story-number">03</div>
            <span>Bowling</span>
            <h3>Death overs now reward variation, nerve and disguise.</h3>
            <Link to="/lab">Study bowling <Arrow /></Link>
          </article>
        </div>
      </section>

      <section className="section section--sand">
        <div className="legend-callout">
          <div>
            <span className="eyebrow">The legacy collection</span>
            <h2>The players who<br />built the IPL.</h2>
          </div>
          <div className="legend-portrait legend-portrait--large">
            <span>MSD</span>
          </div>
          <div className="legend-copy">
            <span>Featured legend</span>
            <h3>Mahendra Singh Dhoni</h3>
            <p>Five titles. One unrepeatable captaincy language. A career defined by composure under pressure.</p>
            <Link className="button button--dark" to="/players/dhoni">Enter his story <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  )
}

function TeamsPage() {
  const [query, setQuery] = useState('')
  const filtered = teams.filter((team) => `${team.name} ${team.city}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <main>
      <PageIntro eyebrow="The franchise world" title="TEN CLUBS. TEN DISTINCT WORLDS." text="Explore the identities, records, homes and histories of every franchise in the 2024 IPL landscape." />
      <section className="section section--cream">
        <div className="filter-row">
          <label htmlFor="team-search">Find a franchise</label>
          <input id="team-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or city" />
          <span>{filtered.length} franchises</span>
        </div>
        <div className="team-grid">
          {filtered.map((team, index) => (
            <Link className="team-card" key={team.id} to={`/teams/${team.id}`}>
              <div className="team-card__visual" style={{ '--team': team.color, '--team-secondary': team.secondary } as React.CSSProperties}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <TeamMark team={team} size="lg" />
              </div>
              <div className="team-card__body">
                <span>{team.city}</span>
                <h2>{team.name}</h2>
                <p>{team.titles ? `${team.titles} IPL title${team.titles > 1 ? 's' : ''}` : 'Chasing a first title'}</p>
                <Arrow />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function TeamProfile() {
  const { teamId } = useParams()
  const team = teamById(teamId || '')
  if (!team) return <Navigate to="/teams" replace />
  const roster = players.filter((player) => player.team === team.short)
  return (
    <main>
      <section className="profile-hero" style={{ '--team': team.color, '--team-secondary': team.secondary } as React.CSSProperties}>
        <Link className="back-link" to="/teams">← All franchises</Link>
        <div className="profile-hero__mark"><TeamMark team={team} size="lg" /></div>
        <div>
          <span className="eyebrow">{team.city} · Founded {team.founded}</span>
          <h1>{team.name}</h1>
          <p>{team.note}</p>
        </div>
      </section>
      <section className="section section--cream profile-layout">
        <aside>
          <span className="eyebrow">Identity</span>
          <dl className="detail-list">
            <div><dt>Home venue</dt><dd>{team.venue}</dd></div>
            <div><dt>Official site</dt><dd>{team.website}</dd></div>
            <div><dt>Primary color</dt><dd>{team.color}</dd></div>
            <div><dt>Titles</dt><dd>{team.titles}</dd></div>
          </dl>
        </aside>
        <div>
          <span className="eyebrow">Championship history</span>
          <h2>A franchise in numbers</h2>
          <div className="record-tiles">
            {team.records.map((record) => <div key={record.label}><span>{record.label}</span><strong>{record.value}</strong></div>)}
          </div>
          <h2>Players in the archive</h2>
          <p className="muted">Representative historical and 2024-era profiles. This does not imply current squad membership.</p>
          <div className="compact-player-list">
            {roster.map((player) => (
              <Link key={player.id} to={`/players/${player.id}`}>
                <span className="initials">{player.initials}</span>
                <span><strong>{player.name}</strong><small>{player.role}</small></span>
                <Arrow />
              </Link>
            ))}
            {!roster.length && <p>No representative player is in this demonstration archive.</p>}
          </div>
        </div>
      </section>
    </main>
  )
}

function PlayersPage() {
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('All')
  const [team, setTeam] = useState('All')
  const filtered = players.filter((player) =>
    `${player.name} ${player.nationality}`.toLowerCase().includes(query.toLowerCase()) &&
    (role === 'All' || player.role === role) &&
    (team === 'All' || player.team === team),
  )
  return (
    <main>
      <PageIntro eyebrow="The player gallery" title="THE PEOPLE WHO MOVE THE GAME." text="A curated player index spanning batters, bowlers, all-rounders and wicketkeepers. Profiles are demonstration snapshots, not live rosters." />
      <section className="section section--cream">
        <div className="filter-bar">
          <input aria-label="Search players" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search player name" />
          <select value={role} onChange={(event) => setRole(event.target.value)} aria-label="Filter by playing role">
            <option>All</option><option>Batter</option><option>Bowler</option><option>All-rounder</option><option>Wicketkeeper</option>
          </select>
          <select value={team} onChange={(event) => setTeam(event.target.value)} aria-label="Filter by team">
            <option>All</option>{teams.map((item) => <option key={item.short}>{item.short}</option>)}
          </select>
          <span>{filtered.length} profiles</span>
        </div>
        <div className="player-list">
          {filtered.map((player, index) => (
            <Link className="player-row" key={player.id} to={`/players/${player.id}`}>
              <span className="player-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="player-avatar">{player.initials}</span>
              <span className="player-name"><strong>{player.name}</strong><small>{player.role} · {player.nationality}</small></span>
              <span className="player-stat"><small>Runs</small><strong>{player.stats.runs.toLocaleString()}</strong></span>
              <span className="player-stat"><small>Wickets</small><strong>{player.stats.wickets}</strong></span>
              <span className="player-stat"><small>Team</small><strong>{player.team}</strong></span>
              <Arrow />
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function PlayerProfile() {
  const { playerId } = useParams()
  const player = playerById(playerId || '')
  if (!player) return <Navigate to="/players" replace />
  const team = teamByShort(player.team)
  return (
    <main>
      <section className="player-hero" style={{ '--team': team?.color || '#B66A3C', '--team-secondary': team?.secondary || '#12372A' } as React.CSSProperties}>
        <Link className="back-link" to="/players">← Player gallery</Link>
        <div className="player-hero__portrait"><span>{player.initials}</span></div>
        <div className="player-hero__copy">
          <span className="eyebrow">{player.role} · {player.nationality}</span>
          <h1>{player.name}</h1>
          <p>{player.headline}</p>
          <div className="profile-tags"><span>{player.team}</span><span>{player.batting}</span><span>{player.bowling}</span></div>
        </div>
      </section>
      <section className="section section--cream player-detail">
        <div>
          <span className="eyebrow">Career snapshot</span>
          <h2>Numbers behind the name</h2>
          <div className="career-stats">
            {Object.entries(player.stats).map(([key, value]) => (
              <div key={key}><span>{key.replace(/([A-Z])/g, ' $1')}</span><strong>{typeof value === 'number' ? value.toLocaleString() : value}</strong></div>
            ))}
          </div>
          <p className="source-note">Demonstration career snapshot. Figures are for product presentation and are not a live official record.</p>
        </div>
        <div className="chart-card">
          <div className="chart-heading"><div><span>Season journey</span><h3>Runs and wickets</h3></div><small>2020–2024</small></div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={player.seasons}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9d0bf" />
              <XAxis dataKey="season" tick={{ fill: '#596159', fontSize: 12 }} />
              <YAxis tick={{ fill: '#596159', fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="runs" stroke="#12372a" fill="#d6d8c7" strokeWidth={2} />
              <Area type="monotone" dataKey="wickets" stroke="#b66a3c" fill="#efc6a9" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </main>
  )
}

function MatchesPage() {
  const [status, setStatus] = useState('All')
  const [season, setSeason] = useState('All')
  const [query, setQuery] = useState('')
  const filtered = matches.filter((match) =>
    (status === 'All' || match.status === status) &&
    (season === 'All' || match.season === season) &&
    `${match.teamA} ${match.teamB} ${match.venue}`.toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <main>
      <PageIntro eyebrow="The match explorer" title="FOLLOW THE GAME, BALL BY BALL." text="Move through completed finals and landmark fixtures in this curated match archive." />
      <section className="section section--cream">
        <div className="filter-bar">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Team or venue" aria-label="Search matches" />
          <select value={season} onChange={(event) => setSeason(event.target.value)} aria-label="Filter by season">
            <option>All</option>{[...new Set(matches.map((match) => match.season))].map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
            <option>All</option><option>Completed</option><option>Upcoming</option>
          </select>
          <span>{filtered.length} matches</span>
        </div>
        <div className="match-list">
          {filtered.map((match) => (
            <Link className="match-row" key={match.id} to={`/matches/${match.id}`}>
              <div className="match-meta"><span>{match.stage}</span><small>{match.date}</small></div>
              <div className="match-teams">
                <span><strong>{match.teamA}</strong><small>{teamByShort(match.teamA)?.name}</small></span>
                <em>vs</em>
                <span><strong>{match.teamB}</strong><small>{teamByShort(match.teamB)?.name}</small></span>
              </div>
              <div className="match-result"><strong>{match.result}</strong><small>{match.venue}</small></div>
              <Arrow />
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function MatchProfile() {
  const { matchId } = useParams()
  const match = matches.find((item) => item.id === matchId)
  if (!match) return <Navigate to="/matches" replace />
  const teamA = teamByShort(match.teamA)!
  const teamB = teamByShort(match.teamB)!
  return (
    <main>
      <section className="match-hero">
        <Link className="back-link" to="/matches">← Match explorer</Link>
        <span className="eyebrow">{match.season} · {match.stage}</span>
        <div className="scoreboard">
          <div><TeamMark team={teamA} /><strong>{match.teamA}</strong><span>{match.scores[0]}</span></div>
          <em>vs</em>
          <div><TeamMark team={teamB} /><strong>{match.teamB}</strong><span>{match.scores[1]}</span></div>
        </div>
        <h1>{match.result}</h1>
        <p>{match.venue} · {match.date}</p>
      </section>
      <section className="section section--cream match-detail">
        <div>
          <span className="eyebrow">Match summary</span>
          <h2>How the game moved</h2>
          <dl className="detail-list">
            <div><dt>Player of the match</dt><dd>{match.playerOfMatch}</dd></div>
            <div><dt>Stage</dt><dd>{match.stage}</dd></div>
            <div><dt>Venue</dt><dd>{match.venue}</dd></div>
            <div><dt>Data status</dt><dd>Curated demonstration</dd></div>
          </dl>
        </div>
        <div className="chart-card chart-card--wide">
          <div className="chart-heading"><div><span>Match flow</span><h3>Runs by over</h3></div><small>Illustrative progression</small></div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={match.overs.map((runs, index) => ({ over: index + 1, runs }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9d0bf" />
              <XAxis dataKey="over" tick={{ fill: '#596159', fontSize: 12 }} />
              <YAxis tick={{ fill: '#596159', fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="runs" stroke="#b66a3c" fill="#e8c7b5" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
          <p className="source-note">The progression shown is a visual demonstration and not ball-by-ball commentary.</p>
        </div>
      </section>
    </main>
  )
}

function RivalriesPage() {
  return (
    <main>
      <PageIntro eyebrow="The rivalry room" title="WHEN TWO COLORS MEAN MORE." text="Explore the head-to-head stories that gave the IPL its most enduring tension." />
      <section className="section section--cream rivalry-grid">
        {rivalries.map((rivalry) => {
          const teamA = teamByShort(rivalry.teamA)!
          const teamB = teamByShort(rivalry.teamB)!
          return (
            <Link className="rivalry-card" key={rivalry.id} to={`/rivalries/${rivalry.id}`}>
              <div className="rivalry-card__teams">
                <TeamMark team={teamA} size="lg" />
                <span>×</span>
                <TeamMark team={teamB} size="lg" />
              </div>
              <span className="eyebrow">{rivalry.label}</span>
              <h2>{rivalry.teamA} <em>vs</em> {rivalry.teamB}</h2>
              <p>{rivalry.note}</p>
              <div className="rivalry-score"><span>{rivalry.winsA}</span><small>{rivalry.matches} matches</small><span>{rivalry.winsB}</span></div>
              <div className="rivalry-link">Enter the rivalry <Arrow /></div>
            </Link>
          )
        })}
      </section>
    </main>
  )
}

function RivalryProfile() {
  const { rivalryId } = useParams()
  const rivalry = rivalries.find((item) => item.id === rivalryId)
  if (!rivalry) return <Navigate to="/rivalries" replace />
  const teamA = teamByShort(rivalry.teamA)!
  const teamB = teamByShort(rivalry.teamB)!
  return (
    <main>
      <section className="rivalry-hero">
        <Link className="back-link" to="/rivalries">← Rivalry room</Link>
        <span className="eyebrow">{rivalry.label}</span>
        <div className="rivalry-headline"><TeamMark team={teamA} size="lg" /><h1>{rivalry.teamA}<em>vs</em>{rivalry.teamB}</h1><TeamMark team={teamB} size="lg" /></div>
        <p>{rivalry.note}</p>
      </section>
      <section className="section section--cream rivalry-detail">
        <div className="rivalry-statline">
          <div><span>Total matches</span><strong>{rivalry.matches}</strong></div>
          <div><span>{rivalry.teamA} wins</span><strong>{rivalry.winsA}</strong></div>
          <div><span>{rivalry.teamB} wins</span><strong>{rivalry.winsB}</strong></div>
          <div><span>No result</span><strong>{rivalry.nr}</strong></div>
        </div>
        <div className="rivalry-two-col">
          <div><span className="eyebrow">The defining numbers</span><h2>A rivalry measured in margins.</h2><dl className="detail-list"><div><dt>Highest team score</dt><dd>{rivalry.high}</dd></div><div><dt>Closest finish</dt><dd>{rivalry.close}</dd></div></dl></div>
          <div className="timeline">
            <span className="eyebrow">Timeline</span>
            {['2024', '2023', '2022', '2021', '2020'].map((year, index) => (
              <div key={year}><span>{year}</span><p>{index % 2 ? `${rivalry.teamB} extended the series` : `${rivalry.teamA} took the points`}</p></div>
            ))}
            <small>Illustrative timeline; complete match-by-match records require a verified data source.</small>
          </div>
        </div>
      </section>
    </main>
  )
}

function SeasonsPage() {
  return (
    <main>
      <PageIntro eyebrow="The season journey" title="EVERY SEASON HAS A SHAPE." text="Travel through the champions, caps and defining tables of recent IPL history." />
      <section className="section section--cream season-timeline">
        {seasons.map((season) => (
          <Link key={season.year} to={`/seasons/${season.year}`}>
            <span>{season.year}</span>
            <div><strong>{teamByShort(season.champion)?.name}</strong><small>Champions · {season.final}</small></div>
            <p>{season.note}</p>
            <Arrow />
          </Link>
        ))}
      </section>
    </main>
  )
}

function SeasonProfile() {
  const { year } = useParams()
  const season = seasons.find((item) => item.year === year) || seasons[0]
  const champion = teamByShort(season.champion)!
  const runnerUp = teamByShort(season.runnerUp)!
  return (
    <main>
      <section className="season-hero">
        <Link className="back-link" to="/seasons">← Season journey</Link>
        <span className="eyebrow">IPL {season.year}</span>
        <h1>{champion.name}<em>won the season.</em></h1>
        <p>{season.note}</p>
        <div className="season-switcher">
          {seasons.map((item) => <Link key={item.year} className={item.year === season.year ? 'active' : ''} to={`/seasons/${item.year}`}>{item.year}</Link>)}
        </div>
      </section>
      <section className="section section--cream season-detail">
        <div className="season-caps">
          <div><span>Champion</span><strong>{champion.short}</strong><small>{season.final}</small></div>
          <div><span>Runner-up</span><strong>{runnerUp.short}</strong><small>{runnerUp.name}</small></div>
          <div><span>Orange Cap</span><strong>{season.orangeCap}</strong><small>Leading run scorer</small></div>
          <div><span>Purple Cap</span><strong>{season.purpleCap}</strong><small>Leading wicket taker</small></div>
        </div>
        <div className="table-wrap">
          <div className="table-heading"><div><span>Points table</span><h2>League phase</h2></div><small>IPL {season.year}</small></div>
          <table>
            <thead><tr><th>Pos</th><th>Team</th><th>P</th><th>W</th><th>L</th><th>NR</th><th>Pts</th><th>NRR</th></tr></thead>
            <tbody>
              {season.points.map((row, index) => (
                <tr key={row.team}><td>{index + 1}</td><td><strong>{row.team}</strong><small>{teamByShort(row.team)?.name}</small></td><td>{row.played}</td><td>{row.won}</td><td>{row.lost}</td><td>{row.nr}</td><td>{row.points}</td><td>{row.nrr}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

function RecordsPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const filtered = records.filter((record) => (category === 'All' || record.category === category) && `${record.label} ${record.value}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <main>
      <PageIntro eyebrow="The record book" title="THE NUMBERS THAT OUTLIVED THE MOMENT." text="A source-aware index of landmark IPL records. Every entry carries a season or match reference." />
      <section className="section section--cream">
        <div className="filter-bar">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search record or player" aria-label="Search records" />
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter records">
            <option>All</option>{['Batting', 'Bowling', 'Fielding', 'Team', 'Historical'].map((item) => <option key={item}>{item}</option>)}
          </select>
          <span>{filtered.length} records</span>
        </div>
        <div className="record-list">
          {filtered.map((record, index) => (
            <article key={`${record.category}-${record.label}`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><small>{record.category}</small><h2>{record.label}</h2></div>
              <strong>{record.value}</strong>
              <div><b>{record.detail}</b><small>{record.source}</small></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function LegendsPage() {
  const legends = players.filter((player) => ['kohli', 'dhoni', 'rohit', 'russell', 'narine', 'warner'].includes(player.id))
  return (
    <main>
      <PageIntro eyebrow="The legacy collection" title="THE PLAYERS WHO BUILT THE IPL." text="The careers whose influence still shapes the tournament — from captaincy and finishing to mystery spin and fearless batting." />
      <section className="section section--sand">
        <div className="legacy-grid">
          {legends.map((player, index) => (
            <Link className={index === 0 ? 'legacy-card legacy-card--lead' : 'legacy-card'} key={player.id} to={`/players/${player.id}`}>
              <div className="legacy-card__portrait"><span>{player.initials}</span></div>
              <div><span>{String(index + 1).padStart(2, '0')} · {player.role}</span><h2>{player.name}</h2><p>{player.headline}</p><b>Enter profile <Arrow /></b></div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function CricketLab() {
  const [metric, setMetric] = useState<'runs' | 'wickets'>('runs')
  const data = players.slice(0, 8).map((player) => ({ name: player.name.split(' ').at(-1), value: metric === 'runs' ? player.stats.runs : player.stats.wickets }))
  return (
    <main>
      <PageIntro eyebrow="The cricket lab" title="LOOK CLOSER. SEE THE GAME DIFFERENTLY." text="Explore a demonstration comparison of the players in this archive. Change the metric and compare career snapshots." />
      <section className="section section--cream lab-layout">
        <aside>
          <span className="eyebrow">Player comparison</span>
          <h2>One metric.<br />A different story.</h2>
          <p>These comparisons use static demonstration values and are intended for interface exploration, not official ranking.</p>
          <div className="segmented">
            <button className={metric === 'runs' ? 'active' : ''} onClick={() => setMetric('runs')}>Career runs</button>
            <button className={metric === 'wickets' ? 'active' : ''} onClick={() => setMetric('wickets')}>Career wickets</button>
          </div>
        </aside>
        <div className="chart-card chart-card--wide">
          <ResponsiveContainer width="100%" height={430}>
            <BarChart data={data} layout="vertical" margin={{ left: 30, right: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9d0bf" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#596159', fontSize: 12 }} />
              <YAxis type="category" dataKey="name" width={75} tick={{ fill: '#17372a', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#b66a3c" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </main>
  )
}

function VenuesPage() {
  const [query, setQuery] = useState('')
  const filtered = venues.filter((venue) => `${venue.name} ${venue.city}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <main>
      <PageIntro eyebrow="The venue explorer" title="EVERY GROUND HAS ITS OWN MEMORY." text="Compare IPL venues through capacity, matches hosted and representative scoring data." />
      <section className="section section--cream">
        <div className="filter-row"><label htmlFor="venue-search">Find a venue</label><input id="venue-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search city or stadium" /><span>{filtered.length} venues</span></div>
        <div className="venue-grid">
          {filtered.map((venue, index) => (
            <Link className="venue-card" key={venue.id} to={`/venues/${venue.id}`}>
              <div className="venue-card__top"><span>{String(index + 1).padStart(2, '0')}</span><b>{venue.team}</b></div>
              <h2>{venue.name}</h2><p>{venue.city}</p>
              <dl><div><dt>Capacity</dt><dd>{venue.capacity}</dd></div><div><dt>Matches</dt><dd>{venue.matches}</dd></div><div><dt>Avg 1st inns.</dt><dd>{venue.avg}</dd></div></dl>
              <span>Explore venue <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function VenueProfile() {
  const { venueId } = useParams()
  const venue = venues.find((item) => item.id === venueId)
  if (!venue) return <Navigate to="/venues" replace />
  return (
    <main>
      <section className="venue-hero">
        <Link className="back-link" to="/venues">← Venue explorer</Link>
        <span className="eyebrow">{venue.city} · Home of {venue.team}</span>
        <h1>{venue.name}</h1>
        <p>One of the IPL’s most recognisable stages, represented here with a curated demonstration snapshot.</p>
      </section>
      <section className="section section--cream venue-detail">
        <div className="venue-score"><span>Matches hosted</span><strong>{venue.matches}</strong></div>
        <div className="venue-score"><span>Seating capacity</span><strong>{venue.capacity}</strong></div>
        <div className="venue-score"><span>Average first innings</span><strong>{venue.avg}</strong></div>
        <div className="venue-score"><span>Highest team total</span><strong>{venue.high}</strong></div>
        <div className="venue-score"><span>Lowest team total</span><strong>{venue.low}</strong></div>
      </section>
    </main>
  )
}

function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 · Out of bounds</span>
      <h1>This story isn’t in the archive.</h1>
      <Link className="button button--dark" to="/">Return to the universe <Arrow /></Link>
    </main>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/teams/:teamId" element={<TeamProfile />} />
        <Route path="/players" element={<PlayersPage />} />
        <Route path="/players/:playerId" element={<PlayerProfile />} />
        <Route path="/matches" element={<MatchesPage />} />
        <Route path="/matches/:matchId" element={<MatchProfile />} />
        <Route path="/rivalries" element={<RivalriesPage />} />
        <Route path="/rivalries/:rivalryId" element={<RivalryProfile />} />
        <Route path="/seasons" element={<SeasonsPage />} />
        <Route path="/seasons/:year" element={<SeasonProfile />} />
        <Route path="/records" element={<RecordsPage />} />
        <Route path="/legends" element={<LegendsPage />} />
        <Route path="/lab" element={<CricketLab />} />
        <Route path="/venues" element={<VenuesPage />} />
        <Route path="/venues/:venueId" element={<VenueProfile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}
