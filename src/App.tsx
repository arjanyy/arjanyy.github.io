import { useRef, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  CornerDownLeft,
  Download,
  FolderOpen,
  Hash,
  Search,
  SunMoon,
  X,
} from 'lucide-react'
import { Header, Hero } from './Hero'
import { About, Skills, Journey } from './Story'
import { matches, Projects, ProjectDetails } from './Projects'
import { Contact, Footer } from './Contact'
import { sections, projects, cv, type Project } from './data'

type Panel = Project | 'search' | 'calculator' | null
function Modal({
  children,
  close,
  palette,
}: {
  children: ReactNode
  close: () => void
  palette: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = dialog.current!
    el.showModal()
    if (palette) el.querySelector('input')?.focus()
    return () => el.close()
  }, [palette])
  return (
    <dialog
      ref={dialog}
      className={palette ? 'palette' : 'project-modal'}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="modal-inner">
        <button className="icon-btn close" aria-label="Close dialog" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}

function Palette({
  open,
  close,
  toggle,
}: {
  open: (p: Project) => void
  close: () => void
  toggle: () => void
}) {
  const [query, setQuery] = useState('')
  const [index, select] = useState(0)

  const contains = (s: string) => s.toLowerCase().includes(query.trim().toLowerCase())
  const options = [
    ...sections.filter(contains).map((s) => ({
      label: s,
      icon: Hash,
      run: () => {
        close()
        requestAnimationFrame(() => {
          const target = document.getElementById(s.toLowerCase())!
          window.location.hash = target.id
          target.tabIndex = -1
          target.focus({ preventScroll: true })
        })
      },
    })),
    ...[
      {
        label: 'Switch theme',
        icon: SunMoon,
        run: () => {
          toggle()
          close()
        },
      },
      {
        label: 'Download CV',
        icon: Download,
        run: () => {
          const el = document.createElement('a')
          el.href = cv
          el.download = ''
          el.click()
          close()
        },
      },
    ].filter((o) => contains(o.label)),
    ...projects
      .filter((p) => matches(p, query))
      .map((p) => ({ label: p.title, icon: FolderOpen, run: () => open(p) })),
  ]
  useEffect(() => {
    document.getElementById('choice-' + index)?.scrollIntoView({ block: 'nearest' })
  }, [index, query])
  return (
    <>
      <h2 id="dialog-title" className="sr-only">
        Command palette
      </h2>
      <div className="palette-search">
        <Search size={21} />
        <input
          aria-label="Search sections and projects"
          placeholder="Find a section or project…"
          role="combobox"
          aria-controls="results"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-activedescendant={options.length ? 'choice-' + index : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            select(0)
          }}
          onKeyDown={(e) => {
            if (!options.length) return
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault()
              select((index + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length)
            }
            if (e.key === 'Enter') {
              e.preventDefault()
              options[index].run()
            }
          }}
        />
      </div>
      <div id="results" role="listbox" aria-label="Matches">
        {options.map(({ icon: Icon, label, run }, i) => (
          <div
            key={label}
            id={'choice-' + i}
            role="option"
            aria-selected={index === i}
            onMouseDown={(e) => e.preventDefault()}
            onClick={run}
          >
            <Icon size={17} />
            {label}
            {i === index ? <CornerDownLeft size={15} /> : <ArrowRight size={15} />}
          </div>
        ))}
      </div>
      {!options.length && <p role="status">No matches. Try a technology such as Java.</p>}
      <small>↑ ↓ to move · Enter to choose · Esc to close</small>
    </>
  )
}

const method = projects.find((p) => p.key === 'steffensen')!
function toggleTheme() {
  const html = document.documentElement
  const next = html.dataset.theme === 'light' ? 'dark' : 'light'
  html.dataset.theme = next
  try {
    localStorage.setItem('ag-theme', next)
  } catch {
    /* Browsing without storage still supports theme changes. */
  }
}

export function App() {
  const [panel, setPanel] = useState<Panel>(null)
  function close() {
    if (location.hash === '#demo')
      history.replaceState(null, '', location.pathname + location.search)
    setPanel(null)
  }
  useEffect(() => {
    const hash = () => {
      if (location.hash === '#demo') setPanel('calculator')
      else setPanel(null)
    }
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (location.hash === '#demo')
          history.replaceState(null, '', location.pathname + location.search)
        setPanel((prev) => (prev === 'search' ? null : 'search'))
      }
    }
    hash()
    addEventListener('hashchange', hash)
    addEventListener('keydown', shortcut)
    if (!('IntersectionObserver' in window))
      return () => {
        removeEventListener('hashchange', hash)
        removeEventListener('keydown', shortcut)
      }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
      },
      { rootMargin: '0px 0px -5% 0px' },
    )
    document.querySelectorAll('.block > div,.block > h2').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add('reveal')
        observer.observe(el)
      }
    })
    return () => {
      removeEventListener('hashchange', hash)
      removeEventListener('keydown', shortcut)
      observer.disconnect()
    }
  }, [])
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header openPalette={() => setPanel('search')} toggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Skills open={setPanel} />
        <Projects open={setPanel} />
        <Journey />
        <Contact />
      </main>
      <Footer />
      {panel && (
        <Modal
          key={typeof panel === 'string' ? panel : panel.key}
          close={close}
          palette={panel === 'search'}
        >
          {panel === 'search' ? (
            <Palette open={setPanel} close={close} toggle={toggleTheme} />
          ) : (
            <ProjectDetails
              p={panel === 'calculator' ? method : panel}
              calculator={panel === 'calculator'}
              close={close}
            />
          )}
        </Modal>
      )}
    </>
  )
}
