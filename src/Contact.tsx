import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUp, Check, Copy, Mail, Send } from 'lucide-react'
import { cv, email, sections } from './data'
import { Logo, Socials } from './Hero'

function ContactForm() {
  const [draft, setDraft] = useState('')
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fields = Array.from(form.querySelectorAll('input,textarea')) as (
      HTMLInputElement | HTMLTextAreaElement
    )[]
    for (const f of fields) f.setCustomValidity(f.value.trim() ? '' : 'Please fill in this field.')
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const field = (name: string) => String(data.get(name)).trim()
    const body = field('message') + '\n\n' + field('name') + '\n' + field('email')
    const url =
      'mailto:' +
      email +
      '?subject=' +
      encodeURIComponent(field('subject')) +
      '&body=' +
      encodeURIComponent(body)
    setDraft(url)
    window.location.href = url
  }
  return (
    <form
      className="contact-form"
      onSubmit={prepare}
      onInput={(e) => {
        ;(e.target as HTMLInputElement).setCustomValidity('')
        setDraft('')
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" placeholder="Your name" maxLength={100} required />
      </label>
      <label>
        Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={200}
        />
      </label>
      <label>
        Subject
        <input name="subject" placeholder="What’s on your mind?" required maxLength={140} />
      </label>
      <label>
        Message
        <textarea
          name="message"
          placeholder="Tell me a little about your idea…"
          rows={4}
          required
          maxLength={1400}
        />
      </label>
      <button className="btn primary" type="submit">
        Open email draft <Send />
      </button>
      <p role="status">
        {draft ? (
          <>
            Draft prepared. Send it from your email app. If it didn’t open,{' '}
            <a href={draft}>try again</a> or copy my address and use your webmail.
          </>
        ) : (
          'You’ll review and send the message in your email app.'
        )}
      </p>
    </form>
  )
}

export function Contact() {
  const [feedback, note] = useState('')
  const timer = useRef<number>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      note('Email copied')
    } catch {
      note('Select the address to copy it manually.')
    }
    timer.current = window.setTimeout(() => note(''), 3500)
  }
  return (
    <section className="block wrap split" id="contact">
      <div>
        <div className="eyebrow">06 / Contact</div>
        <h2>
          Have an interesting idea? Let’s build something <em>meaningful.</em>
        </h2>
        <div className="email">
          <a href={'mailto:' + email}>
            <Mail size={20} />
            {email}
          </a>
          <button className="icon-btn" aria-label="Copy email address" onClick={copy}>
            {feedback === 'Email copied' ? <Check /> : <Copy />}
          </button>
        </div>
        <div className="copy-note" role="status">
          {feedback}
        </div>
        <Socials />
      </div>
      <ContactForm />
    </section>
  )
}
export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear())
  useEffect(() => setYear(new Date().getFullYear()), [])
  return (
    <>
      <footer className="wrap">
        <div>
          <Logo />
          <p>
            © <span suppressHydrationWarning>{year}</span> Arjanit Gojani
            <br />
            Computer Science student &amp; aspiring software developer
          </p>
        </div>
        <nav aria-label="Footer">
          {sections.map((s) => (
            <a key={s} href={'#' + s.toLowerCase()}>
              {s}
            </a>
          ))}
          <a href={cv} download>
            CV
          </a>
        </nav>
        <div>
          <a href={'mailto:' + email} aria-label="Email Arjanit">
            <Mail size={21} />
          </a>
          <Socials />
        </div>
      </footer>
      <a className="top icon-btn" href="#home" aria-label="Back to top">
        <ArrowUp />
      </a>
    </>
  )
}
