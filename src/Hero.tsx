import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  Command,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { github, linkedin, sections } from './data'

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Arjanit Gojani home">
      <svg viewBox="0 0 78 40" width="72" height="37" aria-hidden="true" fill="currentColor">
        <path d="M0 37 16 3h8l16 34h-9L20 12 13 28h10l3 6H10l-1.5 3Z" />
        <path
          d="M64 10a16 16 0 0 0-25 1.6 16 16 0 0 0 4.8 22C54 39.3 65.4 33.9 65.4 21H52"
          fill="none"
          stroke="currentColor"
          strokeWidth="6.8"
        />
        <circle cx="74" cy="33.5" r="3.8" fill="var(--accent)" />
      </svg>
    </a>
  )
}
export function Header({
  openPalette,
  toggleTheme,
}: {
  openPalette: () => void
  toggleTheme: () => void
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const trigger = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    const parts = sections.map((name) => document.getElementById(name.toLowerCase())!)
    const progress = document.getElementById('progress')!
    function position() {
      const height = document.documentElement.scrollHeight - innerHeight
      progress.style.transform = 'scaleX(' + Math.min(1, scrollY / Math.max(1, height)) + ')'
      const i = parts.reduce(
        (prev, node, j) =>
          node.getBoundingClientRect().top <= Math.min(245, innerHeight * 0.35) ? j : prev,
        0,
      )
      setActive(scrollY >= height - 2 ? 'Contact' : sections[i])
      document.body.classList.toggle('scrolled', scrollY > innerHeight * 0.8)
    }
    position()
    addEventListener('scroll', position, { passive: true })
    addEventListener('resize', position)
    const observer = new ResizeObserver(position)
    observer.observe(document.body)
    return () => {
      removeEventListener('scroll', position)
      removeEventListener('resize', position)
      observer.disconnect()
    }
  }, [])
  useEffect(() => {
    if (!open) return
    function dismiss(e: Event) {
      if (!bar.current?.contains(e.target as Node)) setOpen(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])
  return (
    <header
      ref={bar}
      className="site-header"
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setOpen(false)
      }}
    >
      <div className="wrap header-inner">
        <Logo />
        <button
          ref={trigger}
          className="icon-btn menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'expanded' : ''}>
          {sections.map((name) => (
            <a
              key={name}
              href={'#' + name.toLowerCase()}
              aria-current={name === active ? 'location' : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <button
            className="shortcut"
            aria-label="Open command palette"
            title="Search with Ctrl or Command + K"
            aria-keyshortcuts="Control+k Meta+k"
            onClick={() => {
              setOpen(false)
              openPalette()
            }}
          >
            <Command size={15} />K
          </button>
          <button className="icon-btn theme" onClick={toggleTheme} title="Switch color theme">
            <span className="to-light">
              <Sun />
              <span className="sr-only">Switch to light theme</span>
            </span>
            <span className="to-dark">
              <Moon />
              <span className="sr-only">Switch to dark theme</span>
            </span>
          </button>
        </div>
      </div>
      <div id="progress" aria-hidden="true" />
    </header>
  )
}

export function Socials() {
  return (
    <div className="socials">
      <a href={github} target="_blank" rel="noopener" aria-label="GitHub profile">
        <Github />
      </a>
      <a href={linkedin} target="_blank" rel="noopener" aria-label="LinkedIn profile">
        <Linkedin />
      </a>
    </div>
  )
}

function Portrait() {
  return (
    <div className="portrait">
      <div className="aura" />
      <div className="halo" />
      <div className="orbit behind" />
      <div className="photo">
        <img
          fetchPriority="high"
          src="/media/arjanit-gojani.jpg"
          srcSet="/media/arjanit-gojani-512.webp 512w, /media/arjanit-gojani-985.webp 985w"
          sizes="(max-width: 800px) min(62vw, 330px), min(31vw, 450px)"
          alt="Arjanit Gojani"
          width="985"
          height="1086"
        />
      </div>
      <div className="orbit front" />
      <svg className="spark s1" aria-hidden="true" viewBox="0 0 60 60">
        <path d="M30 0C33 23 37 27 60 30 37 33 33 37 30 60 27 37 23 33 0 30 23 27 27 23 30 0" />
      </svg>
      <svg className="spark s2" aria-hidden="true" viewBox="0 0 60 60">
        <path d="M30 0C33 23 37 27 60 30 37 33 33 37 30 60 27 37 23 33 0 30 23 27 27 23 30 0" />
      </svg>
      <span className="orb" />
      <span className="signature" aria-hidden="true">
        Arjanit Gojani
      </span>
    </div>
  )
}

function LocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Belgrade',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    const tick = () => setTime(formatter.format(new Date()))
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <span className="time" aria-label="Local time in Klinë">
      {time}
    </span>
  )
}

export function Hero() {
  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion:reduce)').matches)
      return
    const node = event.currentTarget,
      box = node.getBoundingClientRect()
    node.style.setProperty('--mx', ((event.clientX - box.left) / box.width - 0.5) * 22 + 'px')
    node.style.setProperty('--my', ((event.clientY - box.top) / box.height - 0.5) * 22 + 'px')
  }
  return (
    <section
      id="home"
      aria-label="Introduction"
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--mx')
        e.currentTarget.style.removeProperty('--my')
      }}
    >
      <div className="wrap hero">
        <div className="intro">
          <div className="eyebrow name">Arjanit Gojani</div>
          <h1>
            <span>Building Digital</span> <span>Experiences Through</span>{' '}
            <span>
              Code &amp; <em>Creativity.</em>
            </span>
          </h1>
          <p>
            I’m <strong>Arjanit Gojani</strong>, a Computer Science student passionate about
            software development, modern web technologies, and creating meaningful digital
            experiences.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              Explore My Work <ArrowDownRight />
            </a>
            <a className="btn" href="#contact">
              <Mail />
              Get in Touch
            </a>
            <Socials />
          </div>
        </div>
        <Portrait />
      </div>
      <div className="hero-foot wrap">
        <a className="scroll-link" href="#about">
          <span>
            <ArrowDown size={15} />
          </span>
          Scroll to explore
        </a>
        <div className="location">
          <MapPin size={15} />
          Klinë, Kosovo
          <LocalTime />
        </div>
      </div>
    </section>
  )
}
