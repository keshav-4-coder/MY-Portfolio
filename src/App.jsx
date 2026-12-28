import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import { startLight } from './light.js'
import {
  about,
  certifications,
  education,
  khata,
  moreWork,
  person,
  pipelines,
  skills,
  teamApps,
} from './content.js'

const outside = { target: '_blank', rel: 'noopener noreferrer' }

// The soft light around a [data-lit] frame
const Glow = () => <span className="glow" aria-hidden="true" />

function CodeLink({ href, name }) {
  return (
    <a className="text-link" href={href} {...outside}>
      View the code<span className="sr-only"> for {name} on GitHub</span>
    </a>
  )
}

function Links({ item }) {
  return (
    <p className="links">
      {item.demo && (
        <a className="text-link" href={item.demo} {...outside}>
          Try it live<span className="sr-only">: {item.title}</span>
        </a>
      )}
      <CodeLink href={item.code} name={item.title} />
    </p>
  )
}

function Header() {
  return (
    <header className="top">
      <a className="home" href="#top" aria-label="Keshav Thapa Xetri, back to top">
        <Logo />
      </a>
      <nav aria-label="Main">
        <a href="#projects">Projects</a>
        <a href="#cv">CV</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <h1>
        {person.name.map((word) => (
          <span key={word}>{word} </span>
        ))}
      </h1>
      <div className="portrait" data-lit>
        <Glow />
        <img
          src="/portrait.webp"
          width="970"
          height="1194"
          alt="Keshav in a black suit and an open white shirt"
          fetchPriority="high"
        />
        <div className="rim" aria-hidden="true" />
      </div>
      <div className="intro">
        <p>{person.intro}</p>
        <p>{person.looking}</p>
        <div className="actions">
          <a className="button" href={person.cv} download>
            Download CV
          </a>
          <a className="button quiet" data-lit href="#contact">
            <Glow />
            Contact me
          </a>
        </div>
      </div>
    </section>
  )
}

function Khata() {
  const [shown, setShown] = useState(0)
  const tabs = useRef([])

  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (shown + step + khata.screens.length) % khata.screens.length
    setShown(next)
    tabs.current[next].focus()
  }

  return (
    <article className="khata">
      <div className="khata-text">
        <h3>{khata.title}</h3>
        <p className="lead">{khata.summary}</p>
        <dl>
          {khata.points.map(([claim, how]) => (
            <div key={claim}>
              <dt>{claim}</dt>
              <dd>{how}</dd>
            </div>
          ))}
        </dl>
        <p className="stack">Built with {khata.stack}</p>
        <CodeLink href={khata.code} name={khata.title} />
      </div>
      <div className="khata-screens">
        <div className="frame shot" data-lit>
          <Glow />
          {khata.screens.map((screen, i) => (
            <img
              key={screen.id}
              id={`screen-${screen.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${screen.id}`}
              hidden={i !== shown}
              src={screen.src}
              alt={screen.alt}
              width="1280"
              height="860"
              loading="lazy"
            />
          ))}
        </div>
        <div className="tabs" role="tablist" aria-label="Khata screens" onKeyDown={onKeyDown}>
          {khata.screens.map((screen, i) => (
            <button
              key={screen.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              id={`tab-${screen.id}`}
              type="button"
              role="tab"
              aria-selected={i === shown}
              aria-controls={`screen-${screen.id}`}
              tabIndex={i === shown ? 0 : -1}
              onClick={() => setShown(i)}
            >
              {screen.label}
            </button>
          ))}
        </div>
      </div>
    </article>
  )
}

function TeamApp({ app }) {
  return (
    <article className="team-app">
      <div className="frame shot" data-lit>
        <Glow />
        <img src={app.image.src} alt={app.image.alt} width="1100" height="696" loading="lazy" />
      </div>
      <h3>{app.title}</h3>
      <p>{app.summary}</p>
      <p className="role">{app.role}</p>
      <p className="stack">Built with {app.stack}</p>
      <CodeLink href={app.code} name={app.title} />
    </article>
  )
}

function Pipeline({ item }) {
  return (
    <article className="pipeline frame" data-lit>
      <Glow />
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <ol>
        {item.steps.map(([step, tool]) => (
          <li key={step}>
            <strong>{step}</strong>
            <span>{tool}</span>
          </li>
        ))}
      </ol>
      {item.note && <p className="stack">{item.note}</p>}
      {item.code && <Links item={item} />}
    </article>
  )
}

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <Khata />
      <div className="team-apps">
        {teamApps.map((app) => (
          <TeamApp key={app.title} app={app} />
        ))}
      </div>
      <div className="pipelines">
        {pipelines.map((item) => (
          <Pipeline key={item.title} item={item} />
        ))}
      </div>
      <h3 className="more-title">More projects</h3>
      <ul className="more">
        {moreWork.map((item) => (
          <li key={item.title}>
            <img src={item.image.src} alt={item.image.alt} width="900" height="542" loading="lazy" />
            <h4>{item.title}</h4>
            <p>{item.text}</p>
            <p className="stack">Built with {item.stack}</p>
            <Links item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function Sheet() {
  return (
    <section className="sheet frame" id="cv" data-lit>
      <Glow />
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
      <div className="reach frame" data-lit>
        <Glow />
        <h2>Write to me</h2>
        <a className="email" href={`mailto:${person.email}`}>
          {person.email}
        </a>
        <div className="actions">
          <button className="button" type="button" onClick={copy}>
            <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
          </button>
          <a className="button quiet" data-lit href={`tel:${person.phone.replace(/\s/g, '')}`}>
            <Glow />
            Call {person.phone}
          </a>
        </div>
        <p className="elsewhere">
          <a className="text-link" href={person.linkedin} {...outside}>
            LinkedIn
          </a>
          <a className="text-link" href={person.github} {...outside}>
            GitHub
          </a>
        </p>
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
      <div className="lamp" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Sheet />
        <Contact />
      </main>
      <footer>
        <p>Keshav Thapa Xetri, Kathmandu, Nepal</p>
      </footer>
    </>
  )
}
