import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { about, certifications, education, person, pipeline, projects, road, skills } from './content.js'
import { startGlass } from './glass.js'
import { startLight } from './light.js'

const outside = { target: '_blank', rel: 'noopener noreferrer' }

/** Cross-fades between two states where the browser can. */
function blend(change) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  document.startViewTransition(() => flushSync(change))
}

function Header() {
  return (
    <header className="top glass" data-lit>
      <a className="home" href="#top" aria-label="Keshav Thapa Xetri, back to top">
        <img src="/face.webp" alt="" width="44" height="44" />
      </a>
      <nav aria-label="Main">
        <a href="#projects">Projects</a>
        <a href="#next">Plan</a>
        <a href="#cv">CV</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  const canvas = useRef(null)
  const photo = useRef(null)
  const [glass, setGlass] = useState(false)

  useEffect(() => {
    let stop
    let gone = false
    photo.current.decode().then(() => {
      if (gone) return
      stop = startGlass(canvas.current, photo.current)
      setGlass(Boolean(stop))
    }, () => {})
    return () => {
      gone = true
      stop?.()
    }
  }, [])

  return (
    <section className={glass ? 'hero has-glass' : 'hero'} id="top">
      <canvas ref={canvas} aria-hidden="true" />
      <img
        ref={photo}
        className="portrait"
        src="/portrait.webp"
        width="970"
        height="1194"
        alt="Keshav in a black suit and an open white shirt"
        fetchPriority="high"
      />
      <h1>
        {person.name.map((word) => (
          <span key={word}>{word} </span>
        ))}
      </h1>
      <div className="intro">
        <p className="lead">{person.intro}</p>
        <p>{person.now}</p>
        <div className="actions">
          <a className="button" href="#projects">
            Run my projects
          </a>
          <a className="button glass" data-lit href={person.cv} download>
            Download CV
          </a>
        </div>
      </div>
    </section>
  )
}

function Stage() {
  const [picked, setPicked] = useState(0)
  const [running, setRunning] = useState(false)
  const [full, setFull] = useState(false)
  const tabs = useRef([])
  const close = useRef(null)
  const project = projects[picked]

  const pick = (index) =>
    blend(() => {
      setPicked(index)
      setRunning(false)
      setFull(false)
    })
  const run = () => {
    setRunning(true)
    setFull(window.innerWidth < 860)
  }
  const stop = () => {
    setRunning(false)
    setFull(false)
  }
  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (picked + step + projects.length) % projects.length
    pick(next)
    tabs.current[next].focus()
  }

  useEffect(() => {
    document.documentElement.classList.toggle('locked', full)
    if (!full) return
    close.current?.focus()
    const leave = (event) => event.key === 'Escape' && setFull(false)
    window.addEventListener('keydown', leave)
    return () => window.removeEventListener('keydown', leave)
  }, [full])

  return (
    <section className="projects" id="projects">
      <h2>Projects you can run</h2>
      <p className="under">Pick one marked Live. Most run in this window, and three open in a new tab.</p>

      <div className="stage">
        <div className={`window glass${running ? ' running' : ''}${full ? ' full' : ''}`} data-lit>
          <div className="bar">
            <strong>{project.title}</strong>
            {running && (
              <span>
                <button type="button" onClick={() => setFull(!full)}>
                  {full ? 'Smaller' : 'Full screen'}
                </button>
                <button type="button" ref={close} onClick={stop}>
                  Close
                </button>
              </span>
            )}
          </div>
          <div className="screen">
            {running ? (
              <iframe key={project.id} src={project.run} title={`${project.title}, running`} allow="autoplay; camera" />
            ) : (
              <>
                <img src={project.image} alt={project.alt} width="1100" height="690" loading="lazy" />
                {project.run && (
                  <button type="button" className="run" onClick={run}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
                    </svg>
                    Run<span className="sr-only"> {project.title}</span>
                  </button>
                )}
                {project.site && (
                  <a className="run" href={project.site} {...outside}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 16 17 7M9.5 7H17v7.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                    </svg>
                    Open<span className="sr-only"> {project.title} in a new tab</span>
                  </a>
                )}
              </>
            )}
          </div>
        </div>

        <div className="rack" role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onKeyDown}>
          {projects.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={i === picked}
              aria-controls={`project-${item.id}`}
              tabIndex={i === picked ? 0 : -1}
              onClick={() => pick(i)}
            >
              {item.title}
              {(item.run || item.site) && <i>Live</i>}
            </button>
          ))}
        </div>

        {projects.map((item, i) => (
          <article key={item.id} id={`project-${item.id}`} role="tabpanel" aria-labelledby={`tab-${item.id}`} hidden={i !== picked}>
            <div>
              <h3>{item.title}</h3>
              <p className="lead">{item.text}</p>
            </div>
            <div>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="stack">Built with {item.stack}</p>
              <p className="links">
                <a className="text-link" href={item.code} {...outside}>
                  View the code<span className="sr-only"> for {item.title} on GitHub</span>
                </a>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Pipeline() {
  return (
    <section className="pipeline" id="how">
      <h2>{pipeline.title}</h2>
      <p className="under">{pipeline.text}</p>
      <ol>
        {pipeline.steps.map(([step, what, tool]) => (
          <li key={step}>
            <h3>{step}</h3>
            <p>{what}</p>
            <p className="stack">{tool}</p>
          </li>
        ))}
      </ol>
      <p className="stack">{pipeline.note}</p>
    </section>
  )
}

function Road() {
  return (
    <section className="road" id="next">
      <h2>Where this is going</h2>
      <ol>
        {road.map(([when, what], i) => (
          <li key={when} className={i === 0 ? 'glass here' : 'planned'} data-lit={i === 0 ? '' : undefined}>
            <h3>{when}</h3>
            <p>{what}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Sheet() {
  return (
    <section className="sheet" id="cv">
      <div className="sheet-head">
        <h2>CV</h2>
        <a className="button dark" href={person.cv} download>
          Download as PDF
        </a>
      </div>

      <h3>Education</h3>
      <ul className="education">
        {education.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>{item.place}</span>
            <span>{item.when}</span>
          </li>
        ))}
      </ul>

      <h3>Skills</h3>
      <dl className="skills">
        {skills.map(([group, list]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>

      <h3>Certificates</h3>
      <ul className="certificates">
        {certifications.map(([name, from]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{from}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2500)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="about">
        <h2>About me</h2>
        {about.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <div className="slab glass" data-lit>
        <div className="inner" data-lit>
          <h2>Write to me</h2>
          <a className="email" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <div className="actions">
            <button className="button" type="button" onClick={copy}>
              <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
            </button>
            <a className="button glass" data-lit href={`tel:${person.phone.replace(/\s/g, '')}`}>
              Call {person.phone}
            </a>
          </div>
          <p className="links">
            <a className="text-link" href={person.linkedin} {...outside}>
              LinkedIn
            </a>
            <a className="text-link" href={person.github} {...outside}>
              GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useEffect(() => startLight(), [])

  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <div className="rig" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Header />
      <main>
        <Hero />
        <Stage />
        <Pipeline />
        <Road />
        <Sheet />
        <Contact />
      </main>
      <footer>
        <p>Keshav Thapa Xetri, Kathmandu, Nepal</p>
      </footer>
    </>
  )
}
