import { useState, type CSSProperties } from 'react'
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Github,
  Search,
  Database,
  GitFork,
  MessageSquare,
  Lock,
  Radical,
  ImageOff,
} from 'lucide-react'
import { categories, projects, live, source, type Project } from './data'
import { Demo } from './Demo'

const diagrams = {
  library: { icon: Database, labels: ['Members', 'Loans', 'Books'], note: 'Relational model' },
  threads: { icon: GitFork, labels: ['1', '2', '3', '4', '5', '6'], note: 'Semaphore · 2 permits' },
  chat: {
    icon: MessageSquare,
    labels: ['Client A', 'Server', 'Client B'],
    note: 'TCP · Room general',
  },
  aes: { icon: Lock, labels: ['01', '02', '03', 'BUSY'], note: '3 concurrent requests' },
  steffensen: { icon: Radical, labels: ['1.500', '1.423', '1.414'], note: 'x² − 2 = 0' },
}
function Preview({ p }: { p: Project }) {
  const diagram = diagrams[p.key as keyof typeof diagrams]
  const [image, setImage] = useState<'loading' | 'ready' | 'failed'>('loading')
  return (
    <div
      className={'preview preview-' + p.key}
      data-state={diagram ? 'ready' : image}
      style={{ '--tone': p.tone } as CSSProperties}
    >
      {diagram ? (
        <div className="diagram" role="img" aria-label={p.alt}>
          <diagram.icon size={40} />
          <div>
            {diagram.labels.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <span>{diagram.note}</span>
        </div>
      ) : image === 'failed' ? (
        <span className="missing">
          <ImageOff /> Preview unavailable
        </span>
      ) : (
        <img
          src={
            p.key === 'portfolio'
              ? '/media/share.jpg'
              : '/media/work/' + p.key + (p.key === 'battle' ? '.png' : '.jpg')
          }
          loading="lazy"
          width={1200}
          height={750}
          alt={p.alt}
          onLoad={() => setImage('ready')}
          onError={() => setImage('failed')}
        />
      )}
    </div>
  )
}

export function matches(p: Project, query: string) {
  const fields = [p.title, p.repo, p.summary, ...p.stack, ...p.tags].join(' ').toLowerCase()
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((term) => fields.includes(term))
}

type Open = (p: Project) => void
function ProjectLinks({ p, close }: { p: Project; close?: () => void }) {
  const demo = live(p)
  return (
    <div className="links">
      {demo === '#demo' ? (
        <button
          onClick={() => {
            window.location.hash = 'demo'
          }}
        >
          Try the method <ArrowUpRight />
        </button>
      ) : (
        demo && (
          <a
            href={demo}
            target={demo.startsWith('#') ? undefined : '_blank'}
            rel="noopener"
            onClick={demo.startsWith('#') ? close : undefined}
          >
            {p.key === 'portfolio' ? 'Back to home' : p.key === 'teb' ? 'Case study' : 'Live demo'}{' '}
            <ArrowUpRight />
          </a>
        )
      )}
      <a href={source(p)} target="_blank" rel="noopener">
        <Github /> GitHub<span className="sr-only"> for {p.title}</span>
      </a>
    </div>
  )
}

export function ProjectDetails({
  p,
  close,
  calculator,
}: {
  p: Project
  close: () => void
  calculator: boolean
}) {
  return (
    <>
      {!calculator && <Preview p={p} />}
      <div className="dialog-body">
        <span className="micro">
          {p.tags[0]} · {p.status}
        </span>
        <h2 id="dialog-title">{p.title}</h2>
        {calculator ? (
          <Demo />
        ) : (
          <>
            <p>
              {p.summary} {p.detail}
            </p>
            {p.credit && <p className="credit">{p.credit}</p>}
            <div className="tags">
              {p.stack.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </>
        )}
        {calculator ? (
          <a className="text-link" href={source(p)} target="_blank" rel="noopener">
            Java source on GitHub <ArrowUpRight />
          </a>
        ) : (
          <ProjectLinks p={p} close={close} />
        )}
      </div>
    </>
  )
}
export function Projects({ open }: { open: Open }) {
  const [filter, setFilter] = useState('Featured')
  const [query, setQuery] = useState('')

  const results = projects.filter(
    (p) =>
      (filter === 'Featured' || filter === 'All Projects' || p.tags.some((t) => t === filter)) &&
      matches(p, query),
  )
  const limit = 6
  const paged = filter === 'Featured'
  const expanded = filter === 'All Projects'
  const items = paged ? results.slice(0, limit) : results
  const reset = () => {
    setFilter('Featured')
    setQuery('')
  }
  return (
    <section className="block wrap" id="projects" aria-labelledby="work-title">
      <div className="eyebrow">03 / Projects</div>
      <div className="section-heading">
        <h2 id="work-title">
          Selected <em>work.</em>
        </h2>
        <a href="/projects/" hrefLang="sq" className="text-link">
          Project directory in Albanian <ArrowUpRight />
        </a>
      </div>
      <div className="filters">
        <div role="group" aria-label="Filter projects" className="switches">
          {['Featured', 'All Projects', ...categories].map((t) => (
            <button
              key={t}
              aria-pressed={filter === t}
              onClick={() => {
                setFilter(t)
                if (t === 'Featured') setQuery('')
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={17} />
          <input
            aria-label="Search projects"
            type="search"
            placeholder="Search projects"
            value={query}
            onChange={(e) => {
              if (paged) setFilter('All Projects')
              setQuery(e.target.value)
            }}
          />
        </label>
      </div>
      <div className="sr-only" role="status">
        Showing {items.length} of {results.length} matching projects
      </div>
      <div className="cards">
        {items.map((p, i) => (
          <article
            key={p.key}
            className="card"
            style={{ animationDelay: Math.min(i, 5) * 40 + 'ms' }}
          >
            <Preview p={p} />
            <div className="card-body">
              <div className="meta">
                <span>{p.tags[0]}</span>
                <span>{p.status}</span>
              </div>
              <h3>
                <button onClick={() => open(p)}>
                  {p.title}
                  <ArrowUpRight />
                </button>
              </h3>
              <p>{p.summary}</p>
              <div className="stack">{p.stack.join('  ·  ')}</div>
              <ProjectLinks p={p} />
            </div>
          </article>
        ))}
      </div>
      {!items.length && (
        <div className="empty">
          <Search />
          <h3>No matching projects</h3>
          <p>Try another name or technology.</p>
          <button className="text-link" onClick={reset}>
            Clear filters <ArrowRight />
          </button>
        </div>
      )}
      <div className="more">
        {(paged || (expanded && !query)) && (
          <button
            className="btn"
            onClick={() => {
              if (expanded) {
                document.getElementById('projects')?.scrollIntoView()
                document
                  .querySelector<HTMLButtonElement>('.filters button')
                  ?.focus({ preventScroll: true })
              }
              setFilter(paged ? 'All Projects' : 'Featured')
            }}
          >
            {expanded ? (
              <>
                Show featured projects <ArrowUp />
              </>
            ) : (
              <>
                View all {projects.length} projects <ArrowDown />
              </>
            )}
          </button>
        )}
        <a
          href="https://arjanyy.github.io/fshmn-programinewww-arjanitgojani/"
          target="_blank"
          rel="noopener"
          className="text-link"
        >
          Browse nine WWW exercises <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}
