import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Database,
  Download,
  GraduationCap,
  HeartHandshake,
  Medal,
  MessagesSquare,
  Orbit,
  Plane,
  Server,
  Trophy,
  Users,
  Waypoints,
} from 'lucide-react'
import { cv, projects, type Project } from './data'

export function About() {
  return (
    <section className="wrap block split" id="about">
      <div>
        <div className="eyebrow">01 / About me</div>
        <h2>
          From Klinë <br /> to <em>Berlin.</em>
        </h2>
        <div className="copy">
          <p>
            Maths competitions in Kosovo got me interested in solving problems. As a Computer
            Science student at the University of Prishtina, I now build software and design the
            interfaces people use to interact with it.
          </p>
          <p>
            For my faculty voting app, I had to give each person a clear choice and make sure the
            server counted their vote just once. I like moving between those details, from the first
            sketch to the database.
          </p>
          <p>
            During my upcoming Erasmus+ semester at HWR Berlin, I want to explore how software
            shapes everyday business decisions.
          </p>
        </div>
        <a href={cv} className="btn" download>
          <Download /> Download CV
        </a>
      </div>
      <div className="education" id="education">
        <h3>Education</h3>
        <div className="timeline">
          <div>
            <span className="tile">
              <GraduationCap />
            </span>
            <div>
              <span className="micro">2024 – Present</span>
              <h4>University of Prishtina</h4>
              <p>BSc in Computer Science, Faculty of Mathematical and Natural Sciences</p>
            </div>
          </div>
          <div>
            <span className="tile">
              <Plane />
            </span>
            <div>
              <span className="micro">Summer Semester 2027</span>
              <h4>HWR Berlin, Germany</h4>
              <p>
                Accepted for an upcoming Erasmus+ exchange at the Berlin School of Economics and
                Law, Department of Business and Economics.
              </p>
            </div>
          </div>
        </div>
        <div className="languages">
          <MessagesSquare size={19} />
          Albanian <span>Native</span>
          <i /> English <span>Fluent</span>
        </div>
      </div>
    </section>
  )
}

const groups = [
  {
    title: 'Programming',
    tech: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'TypeScript'],
    project: 'graph',
    example: 'Compare a queue with a stack as two search algorithms explore the same graph.',
  },
  {
    title: 'Frontend',
    tech: ['HTML', 'CSS', 'React', 'Next.js', 'Vite', 'Figma'],
    project: 'teb',
    example: 'Follow a supplier payment from a wireframe to a working interface.',
  },
  {
    title: 'Backend',
    tech: ['Node.js', 'Express', 'FastAPI', 'NestJS', 'Socket.IO', 'PHP'],
    project: 'ghost',
    example: 'See how a Python service connects to a Next.js dashboard.',
  },
  {
    title: 'Databases',
    tech: ['MySQL', 'SQLite', 'phpMyAdmin', 'XAMPP'],
    project: 'library',
    example: 'Trace the relationship between books and members through a loan record.',
  },
  {
    title: 'Tools',
    tech: ['Git', 'GitHub', 'Ubuntu', 'Android Studio', 'Eclipse', 'Cursor'],
    project: 'mks',
    example: 'Explore the client, server and database of a collaborative GitHub project.',
  },
]
const icons: Record<string, string> = { 'C++': 'cplusplus', HTML: 'html5', CSS: 'css3' }
function Tech({ name }: { name: string }) {
  const id = icons[name] || name.toLowerCase().replace(/[. ]/g, '')
  return (
    <li>
      {name === 'phpMyAdmin' ? (
        <Database />
      ) : name === 'XAMPP' ? (
        <Server />
      ) : (
        <img
          loading="lazy"
          src={'/media/icons/' + id + '.svg'}
          width={34}
          height={34}
          alt=""
          className={
            ['github', 'nextjs', 'express', 'cursor', 'socketio'].includes(id) ? 'mono-icon' : ''
          }
        />
      )}{' '}
      {name}
    </li>
  )
}

export function Skills({ open }: { open: (p: Project) => void }) {
  const [group, choose] = useState(groups[0])
  const p = projects.find((item) => item.key === group.project)!
  return (
    <section className="block wrap" id="skills">
      <div className="eyebrow">02 / Skills</div>
      <h2>
        Tools I <em>use.</em>
      </h2>
      <div className="skills-layout">
        <div className="switches" role="group" aria-label="Skill categories">
          {groups.map((g) => (
            <button key={g.title} aria-pressed={group === g} onClick={() => choose(g)}>
              {g.title}
            </button>
          ))}
        </div>
        <div className="skill-panel" key={group.title} aria-live="polite">
          <ul className="tech">
            {group.tech.map((t) => (
              <Tech key={t} name={t} />
            ))}
          </ul>
          <div className="example">
            <Waypoints />
            <p>{group.example}</p>
            <button onClick={() => open(p)}>
              {p.title}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const roles = [
  {
    icon: Users,
    title: 'Youth Manager',
    org: 'UP TO YOUTH · USAID Kosovo',
    text: 'I coordinated youth initiatives in Klinë and represented local young people in community activities.',
  },
  {
    icon: Award,
    title: 'Leadership & Youth Coordination',
    org: 'Certification',
    text: 'I earned a certificate in leadership, youth coordination and community impact.',
  },
  {
    icon: HeartHandshake,
    title: 'Community Volunteer',
    org: 'Klinë, Kosovo',
    text: 'I worked with other volunteers on initiatives supporting our local community.',
  },
]
const milestones = [
  {
    icon: Trophy,
    title: 'EUREKA 8',
    label: 'Top performer',
    text: 'Recognized as a top performer in Kosovo’s national competition.',
  },
  {
    icon: Orbit,
    title: 'Kangaroo Mathematics',
    label: 'Four-time participant',
    text: 'I took part in four editions of the International Kangaroo Mathematics Competition in Kosovo.',
  },
  {
    icon: BookOpen,
    title: 'Maths & Physics',
    label: 'Olympiad participant',
    text: 'I took part in municipal and national Olympiads and Mathematical Plus competitions.',
  },
  {
    icon: Medal,
    title: 'Erasmus+ at HWR Berlin',
    label: 'Accepted · 7 Nov 2026',
    text: 'I received my exchange acceptance for the summer semester of 2027 in Germany.',
  },
]
export function Journey() {
  return (
    <>
      <section className="wrap block split" id="experience">
        <div>
          <div className="eyebrow">04 / Experience</div>
          <h2>
            Leadership &amp; <br /> <em>community.</em>
          </h2>
        </div>
        <div className="roles timeline">
          {roles.map((r) => (
            <div key={r.title}>
              <span className="tile">
                <r.icon />
              </span>
              <div>
                <span className="micro">{r.org}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap block" id="achievements">
        <div className="eyebrow">05 / Achievements</div>
        <h2>
          Personal <em>milestones.</em>
        </h2>
        <div className="awards">
          {milestones.map((m) => (
            <article key={m.title}>
              <m.icon size={34} />
              <span className="micro">{m.label}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
